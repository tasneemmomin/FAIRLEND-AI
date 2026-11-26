import { ApplicantResponse } from "./types";

type Translate = (text: string, vars?: Record<string, string | number>) => string;

const fmtAmount = (value: number): string =>
  Math.round(value).toLocaleString("en-IN");

/**
 * The backend stores the decision narrative in English. For Hindi/Marathi we
 * rebuild the exact same sentences from the structured numbers in the response,
 * so the text stays accurate while being fully localized.
 */
export function buildLocalizedSummary(response: ApplicantResponse, t: Translate): string {
  const foir = Math.round(response.foir_percentage * 10) / 10;
  const lti = Math.round(response.loan_to_income_ratio * 100) / 100;
  const consistency = Math.round(response.consistency_score * 100);

  let headline = "";
  let why = "";

  if (response.recommendation_code === "likely_approved") {
    headline = t(
      "Hello {name}, we are happy to inform you that your loan application is likely to be APPROVED.",
      { name: response.applicant_name }
    );
    why = t(
      "This is because your monthly debt payments are about {foir}% of your income, your loan amount is about {lti} times your yearly income, and your documents matched your declared details at {consistency}%. These are all within our safe lending limits.",
      { foir, lti, consistency }
    );
  } else if (response.recommendation_code === "unlikely_approved") {
    headline = t(
      "Hello {name}, we are sorry to inform you that your loan application is unlikely to be approved right now.",
      { name: response.applicant_name }
    );
    why = t(
      "This is because your monthly debt payments are about {foir}% of your income, your loan amount is about {lti} times your yearly income, and your documents matched your declared details at {consistency}%. One or more of these are outside our safe lending limits.",
      { foir, lti, consistency }
    );
  } else {
    headline = t(
      "Hello {name}, your loan application needs a little more review before a final decision.",
      { name: response.applicant_name }
    );
    why = t(
      "Your monthly debt payments are about {foir}% of your income, your loan amount is about {lti} times your yearly income, and your documents matched your declared details at {consistency}%. A loan officer will take a closer look.",
      { foir, lti, consistency }
    );
  }

  const cfs = (response.counterfactuals || []).slice(0, 2);
  let cfText: string;
  if (cfs.length > 0) {
    const parts = cfs.map((cf) =>
      localizeCounterfactual(cf, response.recommendation_code, t)
    );
    cfText =
      " " +
      t("What could change this result:") +
      " " +
      parts.join(" ") +
      " " +
      t("These are simple steps you can take to improve your chances.");
  } else {
    cfText = " " + t("You are already in a strong position; no major changes are needed.");
  }

  return `${headline} ${why}${cfText}`;
}

export interface CounterfactualLike {
  feature_name: string;
  current_value: unknown;
  suggested_value: unknown;
  change_description: string;
  actionability: string;
}

/**
 * Counterfactual descriptions contain dynamic amounts, so we translate the
 * template and interpolate the same values that the backend used.
 */
export function localizeCounterfactual(
  cf: CounterfactualLike,
  recommendationCode: string,
  t: Translate
): string {
  const current = Number(cf.current_value ?? 0);
  const suggested = Number(cf.suggested_value ?? 0);
  const feature = cf.feature_name;

  if (feature === "requested_amount") {
    if (suggested > current) {
      return t(
        "Your strong financial profile allows you to qualify for up to ₹{amount} (+₹{diff} additional headroom) under standard policy limits.",
        { amount: fmtAmount(suggested), diff: fmtAmount(suggested - current) }
      );
    }
    return t(
      "If the loan amount were ₹{suggested} instead of ₹{current}, this application would likely be approved.",
      { suggested: fmtAmount(suggested), current: fmtAmount(current) }
    );
  }

  if (feature === "tenure_months") {
    if (suggested < current) {
      return t(
        "You can reduce tenure from {current} months to {target} months and maintain approval, saving substantial interest payments.",
        { current, target: suggested }
      );
    }
    return t(
      "If the repayment period were extended to {target} months instead of {current} months, your monthly payments would be lower and this application would likely be approved.",
      { target: suggested, current }
    );
  }

  if (feature === "existing_emis") {
    if (suggested > current) {
      return t(
        "Your risk buffer is strong: your application remains approved even if monthly obligations rise by ₹{extra}.",
        { extra: fmtAmount(suggested - current) }
      );
    }
    return t(
      "If you pay down existing monthly loans by ₹{reduction}, your total debt burden will drop into the approval zone.",
      { reduction: fmtAmount(current - suggested) }
    );
  }

  if (feature === "monthly_income") {
    return t(
      "If you add a co-borrower to bring total household monthly income to ₹{income}, this loan would likely be approved.",
      { income: fmtAmount(suggested) }
    );
  }

  return cf.change_description;
}

const HARD_RULE_PATTERNS: Array<{
  re: RegExp;
  key: string;
  vars: (m: RegExpMatchArray) => Record<string, string | number>;
}> = [
  {
    re: /^Applicant age \((\d+)\) is below minimum required age of (\d+)\.$/,
    key: "Applicant age ({age}) is below the minimum required age of {min}.",
    vars: (m) => ({ age: m[1], min: m[2] }),
  },
  {
    re: /^Applicant age \((\d+)\) exceeds maximum allowable age of (\d+)\.$/,
    key: "Applicant age ({age}) exceeds the maximum allowable age of {max}.",
    vars: (m) => ({ age: m[1], max: m[2] }),
  },
  {
    re: /^Monthly income \(₹([\d,]+)\) is below minimum threshold of ₹([\d,]+)\.$/,
    key: "Monthly income (₹{income}) is below the minimum threshold of ₹{min}.",
    vars: (m) => ({ income: m[1], min: m[2] }),
  },
  {
    re: /^Debt-to-income ratio \(([\d.]+)%\) exceeds hard ceiling of ([\d.]+)%\.$/,
    key: "Debt-to-income ratio ({foir}%) exceeds the hard ceiling of {max}%.",
    vars: (m) => ({ foir: m[1], max: m[2] }),
  },
  {
    re: /^Document-declared income consistency score \(([\d.]+)%\) is below minimum standard of ([\d.]+)%\.$/,
    key: "Document-declared income consistency score ({score}%) is below the minimum standard of {min}%.",
    vars: (m) => ({ score: m[1], min: m[2] }),
  },
];

/** Localizes a policy reason, including hard-rule messages that embed numbers. */
export function localizeReason(reason: string, t: Translate): string {
  for (const pattern of HARD_RULE_PATTERNS) {
    const match = reason.match(pattern.re);
    if (match) {
      return t(pattern.key, pattern.vars(match));
    }
  }
  return t(reason);
}

export function localizeActionability(actionability: string, t: Translate): string {
  return t(actionability);
}
