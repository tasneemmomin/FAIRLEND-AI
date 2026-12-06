::: {align="center"}
`<img src="docs/assets/banner.svg" alt="FairLend AI — Explainable Lending Platform" width="100%" />`{=html}
FairLend AI
Explainable • Voice-Enabled • Fairness-Aware Credit Assessment
Making loan assessment more understandable for applicants and more
transparent for lending teams.
```{=html}
<p>
```
`<a href="https://github.com/tasneemmomin/FAIRLEND-AI">`{=html}`<img src="https://img.shields.io/badge/GitHub-Repository-181717?style=for-the-badge&logo=github" alt="GitHub repository">`{=html}`</a>`{=html}
`<img src="https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white" alt="Python 3.11">`{=html}
`<img src="https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi&logoColor=white" alt="FastAPI">`{=html}
`<img src="https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black" alt="React 19">`{=html}
`<img src="https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white" alt="TypeScript">`{=html}
`<img src="https://img.shields.io/badge/SQLite-SQLAlchemy-003B57?style=for-the-badge&logo=sqlite&logoColor=white" alt="SQLite">`{=html}
```{=html}
</p>
```
Product Overview · Application
Showcase · Features
· Architecture · Quick Start ·
API · Security
:::
---
🚀 Product Overview
Loan applicants often struggle to understand what information is needed,
how their financial profile is assessed, and why a particular
recommendation is produced. Lending teams, meanwhile, need a consistent
way to review applications, verify documents, inspect assessment factors
and retain human control over the final decision.
FairLend AI is a full-stack, research-oriented credit assessment
platform designed to make that workflow more accessible and explainable.
It brings together:
Multilingual application intake through voice or a structured
form in English, Hindi and Marathi.
Document intelligence to extract financial information from
uploaded salary slips and bank statements and compare it with
declared details.
Explainable policy-based assessment with applicant-friendly
reasons and officer-facing assessment details.
Financial stress simulation for exploring hypothetical changes
in income, expenses and obligations.
Fairness and model-health monitoring for lending teams.
Human oversight, with AI outputs presented as recommendations
rather than autonomous lending decisions.
> **Human-in-the-loop by design:** FairLend AI provides decision
> support. A designated human loan officer retains responsibility for
> the final underwriting decision.
The two experiences
---
Applicant experience                Lending officer experience
---
Register and sign in securely       Review the application queue
Apply by voice or typed form        Inspect financial and document
consistency
Upload financial documents          Review policy scorecards and
explanations
Receive an understandable           Record a decision with a reason
recommendation                      code
Explore financial what-if scenarios Monitor fairness and model-health
indicators
Access privacy-related actions      Maintain human oversight and an
audit trail
---
📸 Application Showcase
The following screenshots are intended to help reviewers understand the
product journey from first visit through applicant assessment and
officer review.
> Before publishing screenshots publicly, use synthetic demo records and
> remove personal information, email addresses, phone numbers, tokens
> and demo credentials.
1. Product landing page
```{=html}
<p align="center">
```
`<img src="docs/screenshots/desktop_1280px.png" alt="FairLend AI landing page" width="100%">`{=html}
```{=html}
</p>
```
The landing page introduces the platform, its multilingual
voice-enabled approach and the applicant and officer entry points.
2. Applicant sign-in and registration
```{=html}
<p align="center">
```
`<img src="docs/redesign/after/06-applicant-auth.jpeg" alt="Applicant authentication screen" width="88%">`{=html}
```{=html}
</p>
```
The applicant portal provides a dedicated sign-in and registration
experience.
3. Voice-enabled application intake
```{=html}
<p align="center">
```
`<img src="docs/redesign/after/02-applicant-voice-hindi.jpeg" alt="Multilingual voice intake screen" width="100%">`{=html}
```{=html}
</p>
```
Applicants can provide information conversationally in supported
languages, review the captured information and use a typed fallback.
4. Typed application form
```{=html}
<p align="center">
```
`<img src="docs/redesign/after/04-applicant-typed.jpeg" alt="Typed loan application form" width="100%">`{=html}
```{=html}
</p>
```
The structured form captures applicant, employment, income, loan and
existing-debt information, together with the required consent.
5. Document intake and verification
```{=html}
<p align="center">
```
`<img src="docs/assets/stress-simulator.jpg" alt="Financial stress simulator interface" width="100%">`{=html}
```{=html}
</p>
```
The document workflow supports financial-document uploads for
extraction and consistency checks. Replace this image with the dedicated
document-intake screenshot if a separate image is available in the
repository.
6. Applicant recommendation and actionable explanation
```{=html}
<p align="center">
```
`<img src="docs/redesign/after/08-applicant-recommendation.jpeg" alt="Applicant recommendation and explanation" width="100%">`{=html}
```{=html}
</p>
```
Applicants receive a recommendation, key financial indicators,
understandable assessment factors and practical counterfactual
suggestions. The interface also provides explanation playback and
data-related actions.
7. Officer dashboard and case review
```{=html}
<p align="center">
```
`<img src="docs/redesign/after/05-officer-dashboard.jpeg" alt="Officer dashboard and application review" width="100%">`{=html}
```{=html}
</p>
```
The officer experience includes an application queue, application
inspection, assessment details and the human decision workflow.
8. Responsive experience
```{=html}
<p align="center">
```
`<img src="docs/screenshots/mobile_360px.png" alt="FairLend AI mobile interface" height="420">`{=html}
  
`<img src="docs/screenshots/tablet_768px.png" alt="FairLend AI tablet interface" height="420">`{=html}
```{=html}
</p>
```
The interface includes mobile and tablet layouts in addition to the
desktop experience.
---
✨ What the Platform Does
🎙️ 1. Multilingual conversational intake
Supports English, Hindi and Marathi intake.
Uses `faster-whisper` for speech-to-text processing on CPU with
quantized `int8` computation.
Guides applicants through one question at a time.
Confirms interpreted financial amounts before they are saved.
Recognizes Indian number expressions such as `4.5 lakh`, `50k` and
`forty five thousand`.
Provides a typed alternative and an editable review step.
Raw audio is not stored by the documented default workflow;
transcripts are retained.
📄 2. Document intelligence and consistency checks
Accepts PDF, PNG and JPG financial documents through the upload
workflow.
Uses `pdfplumber` for PDF text extraction and OCR tooling for
scanned/image-based content.
Extracts available financial details such as employee name,
employer, monthly salary and average balance.
Compares extracted information with applicant-declared details.
Produces a consistency result that can help identify mismatches for
review.
Encrypts uploaded documents at rest using Fernet.
🧠 3. Explainable credit assessment
Uses a configurable policy scorecard for the initial assessment
stage.
Evaluates documented factors such as FOIR/DTI, loan-to-income,
employment stability and document consistency.
Provides applicant-facing explanations in simpler language.
Shows lending officers more detailed score components, rule hits and
feature attributions.
Provides counterfactual guidance to illustrate how eligible
financial inputs could affect an assessment.
Keeps recommendations separate from the final human underwriting
decision.
📉 4. Financial stress simulator
The simulator explores hypothetical changes to an applicant's financial
position, including:
Income reductions.
Expense increases.
Additional monthly obligations.
Combined financial shocks.
Custom what-if scenarios.
Assumption-based 12-month cash-flow projections.
The simulator is deterministic: identical inputs produce identical
outputs. Hypothetical scenarios are advisory and do not modify the
underlying application. See
`docs/STRESS_SIMULATION.md`.
⚖️ 5. Fairness monitoring
Provides monitoring metrics including Demographic Parity Difference,
Equal Opportunity Difference and Disparate Impact Ratio.
Displays sample-size warnings where applicable.
Keeps gender, caste and religion outside the credit-scoring model
inputs, as described by the project design.
Uses separately consented demographic information for fairness
auditing.
Includes fairness monitoring in the officer-facing workflow.
🔄 6. Human-in-the-loop model lifecycle
FairLend AI is designed around a staged approach rather than assuming
that a reliable model can be trained from zero labelled decisions.
---
Stage                   Purpose                 What happens
---
Stage 1 --- Policy    Start with transparent  A configurable
engine                rules                   scorecard evaluates
defined financial and
document factors.
Stage 2 --- Human     Build reviewed training Officer decisions are
decision labels       data                    recorded with mandatory
reason codes.
Stage 3 --- Online    Evaluate a learned      An incremental River
learning in shadow      model safely            model learns from
mode                                          decisions and runs in
shadow mode before any
promotion.
The documented default activation gate requires 100 labelled cases, with
at least 20 per class. The shadow model is evaluated against officer
agreement and Brier-score calibration thresholds. Hard policy rules
remain safety guardrails.
---
🧭 How It Works
Applicant journey
Access the applicant portal and register or sign in.
Provide application details using the voice assistant or typed
form.
Review the captured information and provide the required
consent.
Upload financial documents for extraction and consistency
checks.
Receive an AI-assisted recommendation with key factors and an
explanation.
Explore financial scenarios using the stress simulator where
available.
Officer journey
Sign in to the officer portal with an authorized officer
account.
Open the application queue and select a submitted application.
Inspect the applicant profile, financial indicators and document
consistency.
Review the policy scorecard, explanations and available
counterfactual analysis.
Record the underwriting decision with a reason code and any
required notes.
Use monitoring views to inspect fairness and model-health
information.
---
🏗️ System Architecture
FairLend AI uses a React frontend and a FastAPI backend. The backend
exposes REST endpoints and a WebSocket hub, and serves the compiled
frontend application.
``` mermaid
flowchart TB
    User["Applicant / Lending Officer"]

    subgraph Frontend["Frontend — React, TypeScript and Vite"]
        Applicant["Applicant Portal<br/>Voice · Form · Documents · Results"]
        Officer["Officer Portal<br/>Queue · Case Review · Monitoring"]
    end

    subgraph Backend["Backend — FastAPI"]
        Auth["Authentication and Role Checks"]
        API["REST API Routes"]
        WS["WebSocket Hub"]
    end

    subgraph Services["Application and AI Services"]
        Voice["Speech-to-Text<br/>faster-whisper"]
        OCR["Document Extraction and OCR"]
        Policy["Policy Scorecard"]
        Explain["Explainability and Counterfactuals"]
        Fairness["Fairness Monitoring"]
        Stress["Financial Stress Simulation"]
        Online["River Online Model<br/>Shadow Mode"]
    end

    subgraph Data["Persistence and Security"]
        DB[("SQLite<br/>SQLAlchemy")]
        Vault["Encrypted Documents<br/>Fernet"]
    end

    User --> Applicant
    User --> Officer
    Applicant --> API
    Officer --> API
    Applicant <--> WS
    Officer <--> WS
    API --> Auth
    API --> Voice
    API --> OCR
    API --> Policy
    API --> Explain
    API --> Fairness
    API --> Stress
    API --> Online
    API <--> DB
    OCR --> Vault
    Policy --> Explain
    Online --> Explain
```
Technology stack
---
Layer                   Technologies            Responsibility
---
Frontend                React 19, TypeScript 5, User interfaces and
Vite 6, Tailwind CSS    responsive application
experience
Backend                 Python 3.11, FastAPI,   API services,
Uvicorn, Pydantic       application workflows
and validation
Database                SQLAlchemy, SQLite      Application and related
structured data
Speech                  faster-whisper          Speech-to-text
processing
Document processing     pdfplumber,             PDF extraction and OCR
pytesseract, Pillow,    workflows
pypdf
Machine learning        River, SHAP,            Online learning,
scikit-learn, pandas,   explanations and data
NumPy                   processing
Security                JWT, bcrypt, Fernet     Authentication,
password hashing and
document encryption
Testing                 pytest, httpx           Backend unit and
integration testing
Deployment              Render                  Hosting configuration
documented by the
project
---
🧰 Engineering Highlights
FairLend AI brings together several software engineering and AI concepts
in one application:
Full-stack development: a React and TypeScript frontend
integrated with a Python FastAPI backend.
API-driven architecture: separated application services for
authentication, intake, documents, explanations, fairness and stress
analysis.
Role-based access: applicant and officer workflows with
role-aware backend routes.
Document processing: extraction and OCR workflows for financial
documents.
Explainable assessment: policy rules, score components and
applicant-facing explanations.
Responsible model lifecycle: human-labelled decisions,
activation thresholds and shadow-mode evaluation.
Data protection mechanisms: password hashing, encrypted
documents and privacy-related workflows.
Automated testing: a pytest-based test suite covering core
services and application flows.
---
🚀 Run Locally
Prerequisites
Python 3.11
Git
Node.js and npm only if you want to rebuild the frontend
Tesseract OCR for scanned-image OCR workflows
1. Clone the repository
``` bash
git clone https://github.com/tasneemmomin/FAIRLEND-AI.git
cd FAIRLEND-AI
```
2. Start the application
``` bash
python launcher.py
```
On Windows, you can also run:
``` bat
run.bat
```
The launcher is designed to prepare the local environment, install
Python dependencies, initialize the application database, check the
speech model and open the application.
3. Open the application
Service                         Local address
---
Applicant portal                http://127.0.0.1:8000/
Officer portal                  http://127.0.0.1:8000/#officer
Interactive API documentation   http://127.0.0.1:8000/docs
Launcher options
``` bash
python launcher.py --help
```
Option             Purpose
---
`--port PORT`      Run on a custom port
`--reset-db`       Drop and recreate database tables
`--no-browser`     Do not open a browser automatically
`--officer-only`   Open the officer dashboard
`--skip-speech`    Skip the speech model download
Rebuild the frontend (optional)
``` bash
cd frontend
npm install
npm run build
```
---
☁️ Deployment
The repository documents a single-service Render deployment.
---
Setting                             Value
---
Runtime                             Python 3
Build command                       `pip install -r requirements.txt`
Start command                       `uvicorn backend.api.app:app --host 0.0.0.0 --port $PORT`
Python version                      `3.11.9`
Suggested speech model setting      `WHISPER_MODEL_SIZE=tiny`
Configure a strong production `SECRET_KEY` and review database
persistence, upload storage, CORS, authentication, rate limiting and
endpoint access before exposing a deployment publicly.
Scanned-image OCR requires the Tesseract system package. The project
documentation recommends a Docker-based deployment when that capability
is required in the cloud.
Live demo: Add the verified public deployment URL here when it is
available. Do not publish a placeholder URL.
---
🔌 API Overview
The API routes are prefixed with `/api`. Interactive API documentation
is available at `/docs` when the application is running.
---
Area              Method            Endpoint                                Purpose
---
Authentication    POST              `/auth/register`, `/auth/login`         Registration and
sign-in
Authentication    GET               `/auth/me`, `/auth/my-applications`     Current profile
and application
history
Intake            POST              `/intake/submit`                        Submit an
application and
request a
recommendation
Intake            GET               `/intake/{id}`                          Retrieve an
application
Voice             POST              `/voice/init`, `/voice/turn`,           Voice intake and
`/voice/transcribe`                     transcription
Documents         POST              `/documents/upload`,                    Upload and
`/documents/intake-upload`,             analyze documents
`/documents/analyze-intake`
Explainability    GET               `/explain/{id}`                         Retrieve
explanations
Officer           GET               `/officer/applications`,                Queue, case and
`/officer/applications/{id}`,           statistics
`/officer/stats`
Officer           POST              `/officer/applications/{id}/decision`   Record an officer
decision
Fairness          GET               `/fairness/metrics`                     Retrieve fairness
metrics
Stress            GET / POST        `/stress/...`                           Baseline,
scenarios,
projections and
reports
Privacy           GET / POST        `/privacy/...`                          Disclosures,
export and
deletion
workflows
System            GET               `/health`                               Health check
Realtime          WS                `/ws`                                   WebSocket updates
For exact request and response schemas, use the interactive API
documentation generated by FastAPI.
---
🔐 Security, Privacy & Responsible AI
The project includes the following documented security and
responsible-AI mechanisms:
Authentication: bcrypt password hashing and signed JWT sessions.
Role-aware access: separate applicant and officer permissions.
Document encryption: uploaded documents are encrypted at rest
using Fernet.
Audio minimization: raw audio is not stored by the documented
default workflow; transcripts are retained.
Consent-aware data handling: application and optional research
consent are presented separately.
Fairness separation: gender, caste and religion are not used as
credit-scoring model inputs in the documented design.
Applicant privacy workflows: data export and erasure endpoints
are included.
Human oversight: automated outputs are recommendations; the
designated loan officer makes the final decision.
Model guardrails: hard policy rules remain in place while the
online model is evaluated in shadow mode.
> **Important:** These are project design and implementation statements,
> not a claim of regulatory certification, legal approval or production
> readiness. Any real-world deployment requires independent security,
> privacy, legal and lending-policy review.
---
🧪 Testing
Run the backend test suite from the repository root:
``` bash
python -m pytest backend/tests -v
```
The project README documents tests covering areas such as:
Currency and intent parsing.
OCR and document consistency.
Policy rules and scorecard logic.
Online model behavior.
Counterfactual search and plain-language explanations.
Fairness metrics.
Authentication.
Financial stress simulation.
Full-stack application flows.
Run the tests in your own environment and publish the current test
result or CI badge only after verifying it.
---
📚 Project Documentation
---
Document                                                   Description
---
`docs/ARCHITECTURE.md`             System design and data flow
`docs/RESEARCH.md`                     Research background and technical
concepts
`docs/EVALUATION.md`                 Evaluation approach and
measurements
`docs/LIMITATIONS.md`               Known limitations and constraints
`docs/DECISIONS.md`                   Architecture decision records
`docs/STRESS_SIMULATION.md`   Stress simulation assumptions and
calculations
`docs/DEMO_SCRIPT.md`               Guided product demonstration
---
🗺️ Roadmap
The repository identifies the following areas for future improvement:
Deployment hardening: strengthen endpoint authentication, rate
limiting and CORS restrictions.
Persistent production database: move from SQLite to PostgreSQL
and establish persistent document storage.
Containerized OCR: package Tesseract for cloud OCR workflows.
Broader document support: improve support for additional
financial and identity-related document types.
OCR reliability evaluation: measure the effect of extraction
errors on assessment stability.
Continuous integration: run backend tests and frontend builds
automatically with GitHub Actions.
Language expansion: extend multilingual intake and explanations
to additional Indian languages.
---
👥 Project & Contributors
Project: FairLend AI  
Academic context: Final-year B.Tech capstone project in Artificial
Intelligence and Data Science  
Institution: Annasaheb Dange College of Engineering and Technology,
Ashta
---
Contributor                         Contribution
---
Tasneem Momin                   Project lead and developer --- GitHub
profile
---
Add the remaining contributors and project guide here with their
confirmed names, roles and profile links.
---
⚠️ Limitations & Disclaimer
FairLend AI is an academic research prototype for explainable,
voice-assisted lending evaluation. It is not a registered NBFC, a
licensed banking product or certified underwriting software.
An AI recommendation is not a loan sanction or rejection.
A human loan officer must review the application and make the final
decision.
Model behavior and fairness metrics depend on the available data and
sample sizes.
OCR and speech recognition may produce errors and require user or
officer verification.
The online-learning stage is subject to data-volume and evaluation
gates.
Do not enter real personal, identity or financial information into
an unverified public demonstration.
---
::: {align="center"}
Fairer processes begin with clearer explanations.
FairLend AI --- Explainable credit assessment with human oversight.
View the GitHub
Repository
:::
