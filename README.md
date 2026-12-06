<div align="center">

<img src="docs/assets/banner.svg" alt="FairLend AI Banner" width="100%" />

# 🏦 FairLend AI

### Explainable · Voice-Enabled · Fairness-Aware Loan Decision Assistant

[![Python](https://img.shields.io/badge/Python-3.11-3776AB?style=for-the-badge&logo=python&logoColor=white)](https://www.python.org)
[![FastAPI](https://img.shields.io/badge/FastAPI-Backend-009688?style=for-the-badge&logo=fastapi&logoColor=white)](https://fastapi.tiangolo.com)
[![React](https://img.shields.io/badge/React-19-61DAFB?style=for-the-badge&logo=react&logoColor=black)](https://react.dev)
[![TypeScript](https://img.shields.io/badge/TypeScript-5-3178C6?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org)
[![Vite](https://img.shields.io/badge/Vite-6-646CFF?style=for-the-badge&logo=vite&logoColor=white)](https://vitejs.dev)
[![Tailwind](https://img.shields.io/badge/Tailwind-3-06B6D4?style=for-the-badge&logo=tailwindcss&logoColor=white)](https://tailwindcss.com)
[![SQLite](https://img.shields.io/badge/SQLite-SQLAlchemy-003B57?style=for-the-badge&logo=sqlite&logoColor=white)](https://www.sqlalchemy.org)
[![Render](https://img.shields.io/badge/Deployed%20on-Render-46E3B7?style=for-the-badge&logo=render&logoColor=black)](https://render.com)

<p align="center">
  🌐 <b>Live Demo:</b> <a href="https://fairlend-ai-h6v5.onrender.com/"><b>fairlend-ai-h6v5.onrender.com</b></a>
  <br><sub>Hosted on a free server. If it has been idle, the first load can take 30 to 60 seconds.</sub>
</p>

<p align="center">
  <a href="#-application-showcase"><b>Showcase</b></a> •
  <a href="#-key-features"><b>Features</b></a> •
  <a href="#-system-architecture"><b>Architecture</b></a> •
  <a href="#-tech-stack"><b>Tech Stack</b></a> •
  <a href="#-quick-start"><b>Quick Start</b></a> •
  <a href="#-configuration"><b>Configuration</b></a> •
  <a href="#-rest-api-reference"><b>API</b></a> •
  <a href="#-security--privacy"><b>Security</b></a> •
  <a href="#-roadmap"><b>Roadmap</b></a>
</p>

</div>

---

## 🌟 Overview

Most loan decisions are a black box. Applicants get a "yes" or "no" with no reasons and no guidance, while loan officers have little visibility into how consistent or fair their decisions are.

**FairLend AI** is a full-stack loan assessment platform that fixes both sides of this problem:

- **For applicants:** speak or type your details in English, Hindi or Marathi, upload your salary slip or bank statement, and receive a result with a **plain-English explanation** and **practical advice on what could change it**.
- **For loan officers:** a real-time dashboard with explainable scores, document cross-checks, a financial stress analysis, fairness monitoring and a complete audit trail.

> 🧑‍⚖️ **Human in the loop, always.** Every AI output is labelled a *recommendation*. The loan officer is the only decision-maker.

![FairLend AI landing page](docs/screenshots/01-landing-hero.png)

### At a glance

| | |
|---|---|
| 🎙️ **Voice intake** | English, Hindi and Marathi speech-to-text, with a typed fallback |
| 📄 **Document AI** | OCR + PDF extraction with an income consistency score |
| 🧠 **Explainable** | Applicant-friendly reasons and officer-level attributions |
| ⚖️ **Fair by design** | Protected attributes never enter the model; live fairness metrics |
| 📉 **Stress testing** | Deterministic what-if scenarios and a 12-month projection |
| 🔒 **Privacy first** | Encrypted documents, consent, data export and erasure |

---

## 📸 Application Showcase

### 1. Landing Page

<div align="center">
  <img src="docs/screenshots/01-landing-hero.png" alt="FairLend AI landing page" width="92%" />
</div>
<p align="center"><i>Introduces the platform and switches between English, हिन्दी and मराठी. The preview card shows how a spoken request becomes structured loan details.</i></p>

### 2. Applicant Sign-In & Registration

<div align="center">
  <img src="docs/screenshots/02-applicant-signin.png" alt="Applicant sign-in" width="80%" />
</div>
<p align="center"><i>Secure login and registration for borrowers, with a DPDP Act 2023 compliance notice.</i></p>

### 3. Officer Sign-In

<div align="center">
  <img src="docs/screenshots/03-officer-signin.png" alt="Officer sign-in" width="80%" />
</div>
<p align="center"><i>Separate, restricted login for underwriters. Demo credentials let reviewers try the officer dashboard in one click.</i></p>

### 4. Voice Assistant: Consent First

<div align="center">
  <img src="docs/screenshots/04-voice-consent.png" alt="Voice assistant consent" width="92%" />
</div>
<p align="center"><i>The applicant workspace with the voice intake tab. The microphone stays off until the applicant gives explicit consent; no raw audio is stored.</i></p>

### 5. Voice Assistant: Conversation

<div align="center">
  <img src="docs/screenshots/05-voice-conversation.png" alt="Voice assistant conversation" width="80%" />
</div>
<p align="center"><i>Asks one question at a time, accepts speech or typing ("5 lakh", "45k", "₹45,382"), and confirms every value aloud before saving. Hands-free mode is available.</i></p>

### 6. Typed Application with Consent Controls

<div align="center">
  <img src="docs/screenshots/06-typed-intake.png" alt="Typed application form" width="80%" />
</div>
<p align="center"><i>A structured fallback form to review or edit details. It has a required DPDP consent and a separate optional research consent for fairness auditing.</i></p>

### 7. Document Intake

<div align="center">
  <img src="docs/screenshots/07-document-intake.png" alt="Document intake" width="80%" />
</div>
<p align="center"><i>Upload a salary slip, bank statement, PAN or Aadhaar. Details are extracted and cross-checked against what the applicant declared; identity data is masked and never used for scoring.</i></p>

### 8. Financial Stress Simulator

<div align="center">
  <img src="docs/screenshots/08-stress-simulator.png" alt="Financial stress simulator" width="80%" />
</div>
<p align="center"><i>Runs what-if scenarios (income drop, higher expenses, extra EMIs) on a submitted application. Scenarios are advisory only and never change the real application.</i></p>

### 9. Plain-English Recommendation

<div align="center">
  <img src="docs/screenshots/09-applicant-result.png" alt="Applicant recommendation" width="60%" />
</div>
<p align="center"><i>A clear result with key ratios against safe targets, simple reasons and counterfactual advice. Applicants can hear it read aloud, download a summary, export their data or erase it.</i></p>

### 10. Officer Dashboard

<div align="center">
  <img src="docs/screenshots/10-officer-dashboard.png" alt="Officer dashboard" width="92%" />
</div>
<p align="center"><i>The human-in-the-loop lifecycle tracker and live application queue, with tabs for fairness monitoring and model drift.</i></p>

### 11. Officer Case Review

<div align="center">
  <img src="docs/screenshots/11-officer-case-detail.png" alt="Officer case detail" width="45%" />
</div>
<p align="center"><i>Full case view: document consistency, policy scorecard hits, stress analysis, counterfactuals and a decision form that requires a reason code. The officer makes the final decision.</i></p>

---

## ✨ Key Features

### 🎙️ Conversational Voice Assistant
- Local speech-to-text with `faster-whisper` on CPU (quantized `int8`), so audio is not sent to third-party APIs.
- Asks one question at a time, reads it aloud, and confirms numbers back (*"I heard 45,000 rupees. Is that correct?"*).
- Understands Indian number formats: *"4.5 lakh"*, *"50k"*, *"forty five thousand"*.
- Typed fallback and an editable review form. Raw audio is not stored; only transcripts are kept.

### 📄 Document Intelligence
- Drag-and-drop upload of PDF, PNG and JPG salary slips and bank statements.
- Extraction with `pdfplumber` and OCR for employee name, employer, monthly salary and average balance.
- A **Consistency Score** compares declared income with document values and flags mismatches to both applicant and officer.
- Documents are encrypted at rest with Fernet.

### 🧠 Dual Explainability and Actionable Recourse
- **Applicants** get a status (*Likely approved / Needs more review / Unlikely right now*), 3 to 5 jargon-free reasons, and **counterfactual advice** such as *"If the loan amount were ₹4.5 lakh, this would likely be approved."*
- Protected attributes (age, gender, credit history) are locked and never suggested as things to change.
- Explanations are tested against a Flesch-Kincaid reading level target of grade 8 or below.
- **Officers** see signed feature attributions, rule hits, similar past cases, a counterfactual matrix and a drift monitor.

### ⚖️ Fairness and Compliance
- Gender, caste and religion are **never model inputs**. They are collected separately, with consent, only for fairness monitoring.
- Live **Demographic Parity Difference**, **Equal Opportunity Difference** and **Disparate Impact Ratio**, with sample-size warnings.
- Designed around the **DPDP Act 2023** (consent, purpose limitation, export, erasure) and **RBI Digital Lending Guidelines (2022)** (Key Fact Statement, recommendation-only AI).

### 📉 Financial Stress Early-Warning
- Income reduction (5 to 20%), expense inflation (5 to 20%), extra obligations, combined shocks and fully custom scenarios.
- Assumption-based 12-month cash-flow projection and a downloadable scenario report.
- **Strictly deterministic**: the same inputs always give the same outputs, and hypothetical values never modify real records. See [`docs/STRESS_SIMULATION.md`](docs/STRESS_SIMULATION.md).

### 🔄 Learns from Real Officer Decisions
- A three-stage lifecycle (below) that starts with transparent rules and gradually adds an online-learning model, gated by safety checks.

---

## 🏗 System Architecture

A single FastAPI service exposes the REST API and WebSocket hub and also serves the compiled React app, so the whole platform runs on one port.

```mermaid
flowchart TB
    User(["👤 Applicant / Loan Officer"])

    subgraph Client["🖥️ React + Vite Frontend"]
        Applicant["Applicant Portal<br/>(voice, form, results)"]
        Officer["Officer Dashboard<br/>(queue, fairness, drift)"]
    end

    subgraph Gateway["⚙️ FastAPI Gateway"]
        Auth["Auth (JWT + roles)"]
        Routes["REST routes<br/>intake · voice · documents · explain<br/>officer · fairness · privacy · stress"]
        WS["WebSocket hub<br/>(live updates)"]
    end

    subgraph Intelligence["🧠 AI Services"]
        STT["Speech-to-text<br/>faster-whisper"]
        OCR["Document intelligence<br/>pdfplumber + OCR"]
        Policy["Policy scorecard<br/>(Stage 1)"]
        River["Online model + shadow mode<br/>River (Stage 3)"]
        XAI["Explainability<br/>+ counterfactuals"]
        Fair["Fairness monitor"]
        Stress["Stress simulator"]
    end

    subgraph Storage["🔐 Storage"]
        DB[("SQLite<br/>SQLAlchemy")]
        Vault["Encrypted documents<br/>(Fernet)"]
    end

    User <--> Client
    Client -->|"REST / WebSocket"| Gateway
    Gateway --> Auth
    Gateway --> Routes
    Gateway --> WS
    Routes --> Intelligence
    Policy --> XAI
    River --> XAI
    Routes <--> DB
    OCR --> Vault
```

### Three-Stage Cold-Start Lifecycle

A model cannot learn from zero data, and this project ships **no static dataset**. Instead it grows in three transparent stages:

| Stage | What happens |
|---|---|
| **1. Policy engine** | A configurable rule scorecard ([`config/policy_rules.yaml`](config/policy_rules.yaml)) scores FOIR/DTI, loan-to-income, employment stability and document consistency. |
| **2. Human-in-the-loop labeling** | Every officer decision (`approve`, `reject`, `needs_more_info`) with a mandatory reason code becomes a training label. The dashboard shows progress toward activation (default: 100 labels, at least 20 per class). |
| **3. Online learning in shadow mode** | An incremental `river` model (StandardScaler + Hoeffding Adaptive Tree) learns from each decision. It runs silently first and is promoted only after meeting officer-agreement (≥ 80%) and Brier calibration checks. **Hard policy rules always stay as safety guardrails.** |

---

## 🧰 Tech Stack

| Layer | Technology | Highlights |
|---|---|---|
| **Frontend** | React 19 · TypeScript · Vite · Tailwind CSS | Responsive UI, Web Speech (TTS), multilingual interface (English / हिन्दी / मराठी) |
| **Backend** | FastAPI · Uvicorn · Pydantic | REST API, WebSockets, role-based access |
| **Database** | SQLAlchemy · SQLite | Auto-initialized schema and migrations |
| **Machine learning** | River · SHAP · scikit-learn · pandas · NumPy | Online learning, drift detection, attributions |
| **Voice** | faster-whisper | Offline, CPU-friendly speech-to-text |
| **Documents** | pdfplumber · pytesseract · Pillow · pypdf | PDF parsing and OCR |
| **Security** | JWT · bcrypt · Fernet (cryptography) | Hashed passwords, signed sessions, encrypted files |
| **Testing** | pytest · httpx | 100+ unit and integration tests |
| **Hosting** | Render | One-service deployment |

---

## 🚀 Quick Start

### Prerequisites
- **Python 3.11**
- **Node.js** (only if you want to rebuild the frontend; a compiled build is included in `frontend/dist`)
- **Tesseract OCR** (optional, needed only for scanned image documents)

### Run locally

```bash
git clone https://github.com/tasneemmomin/FAIRLEND-AI.git
cd FAIRLEND-AI
python launcher.py
```

On Windows you can also double-click **`run.bat`**.

The launcher creates a virtual environment, installs dependencies, checks the speech model, prepares the database and opens:

| Portal | URL |
|---|---|
| 👤 Applicant | http://127.0.0.1:8000/ |
| 🧑‍💼 Officer | http://127.0.0.1:8000/#officer |
| 📚 API docs | http://127.0.0.1:8000/docs |

<details>
<summary><b>Launcher options</b></summary>

```bash
python launcher.py --help
  --port PORT          # Custom port (default: 8000)
  --reset-db           # Drop and recreate database tables
  --no-browser         # Do not auto-launch the browser
  --officer-only       # Open only the officer dashboard
  --skip-speech        # Skip the speech model download
```
</details>

### Rebuild the frontend (optional)

```bash
cd frontend
npm install
npm run build
```

### Deploy on Render

| Setting | Value |
|---|---|
| Language | Python 3 |
| Build command | `pip install -r requirements.txt` |
| Start command | `uvicorn backend.api.app:app --host 0.0.0.0 --port $PORT` |
| Environment | `PYTHON_VERSION=3.11.9`, `SECRET_KEY=<random>`, `WHISPER_MODEL_SIZE=tiny` |

> 💡 Scanned-image OCR needs the Tesseract system package, so deploy with a Docker image if you need it on the cloud.

---

## ⚙️ Configuration

All settings have sensible defaults and can be overridden with environment variables or a local `.env` file.

| Variable | Default | Purpose |
|---|---|---|
| `SECRET_KEY` | dev default | **Set this in production.** Signs login tokens (use 32+ random characters) |
| `DATABASE_URL` | local SQLite file | Database connection string |
| `WHISPER_MODEL_SIZE` | `base` | Speech model: `tiny` is lighter, `base` is more accurate |
| `WHISPER_DEVICE` | `cpu` | Device for speech-to-text |
| `WHISPER_COMPUTE_TYPE` | `int8` | Quantization for low memory use |
| `STORE_RAW_AUDIO` | `false` | Keep transcripts only, never raw audio |
| `STAGE_ACTIVATION_MIN_LABELS` | `100` | Labeled decisions needed before Stage 3 |
| `STAGE_ACTIVATION_MIN_PER_CLASS` | `20` | Minimum labels per class |
| `SHADOW_PROMOTION_MIN_AGREEMENT` | `0.80` | Officer agreement required for model promotion |
| `SHADOW_PROMOTION_MAX_BRIER` | `0.25` | Maximum calibration error allowed for promotion |

---

## 🔌 REST API Reference

All routes are prefixed with `/api`. Interactive documentation is available at `/docs`.

| Area | Method | Endpoint | Access | Description |
|---|---|---|---|---|
| **Auth** | `POST` | `/auth/register` · `/auth/login` | Public | Create an account / sign in |
| | `GET` | `/auth/me` · `/auth/my-applications` | Signed in | Profile and application history |
| | `POST` | `/auth/logout` | Signed in | End session |
| **Intake** | `POST` | `/intake/submit` | Signed in | Submit an application and get a recommendation |
| | `GET` | `/intake/{id}` | Signed in | Fetch an application result |
| **Voice** | `POST` | `/voice/init` · `/voice/turn` · `/voice/transcribe` | Public | Conversational intake and speech-to-text |
| **Documents** | `POST` | `/documents/upload` · `/documents/intake-upload` · `/documents/analyze-intake` | Signed in | Upload and analyze financial documents |
| **Explain** | `GET` | `/explain/{id}` | Signed in | Applicant and officer explanations |
| **Officer** | `GET` | `/officer/applications` · `/officer/applications/{id}` · `/officer/stats` | Officer | Queue, case detail and lifecycle stats |
| | `POST` | `/officer/applications/{id}/decision` | Officer | Record a decision with a reason code |
| **Fairness** | `GET` | `/fairness/metrics` | Public | Parity and disparate-impact metrics |
| **Stress** | `GET` `POST` | `/stress/applications/{id}/baseline` · `/scenarios` · `/custom` · `/projection` · `/report` | Signed in | What-if scenarios and 12-month projection |
| | `GET` `PUT` | `/stress/config` | Signed in / Officer | Versioned simulation configuration |
| **Privacy** | `GET` `POST` | `/privacy/disclosures` · `/privacy/export/{id}` · `/privacy/delete/{id}` | Public | Disclosures, data export and erasure |
| **System** | `GET` | `/health` | Public | Health check |
| | `WS` | `/ws` | Public | Real-time updates for the officer dashboard |

---

## 🛡️ Security & Privacy

- **Authentication and roles:** bcrypt-hashed passwords, signed JWT sessions (24-hour expiry) and a separate officer role guarding all officer routes.
- **Encryption at rest:** uploaded documents are stored as Fernet-encrypted files.
- **Data minimization:** raw voice audio is never stored; only transcripts are kept.
- **No protected attributes in the model:** these are collected separately, with explicit consent, purely for fairness auditing.
- **Applicant rights:** one-click JSON export and full erasure of personal data.
- **Guardrails:** hard policy rules always override the learned model, and every AI result is labelled a recommendation.
- **Secrets:** `.env` files, the database, encryption keys and uploads are excluded from Git.

---

## 🧪 Testing

```bash
python -m pytest backend/tests -v
```

The suite covers currency and intent parsing, OCR and consistency checks, policy rules, the online model, counterfactual search, plain-English readability, fairness metrics, authentication, the financial stress simulator and full-stack flows.

---

## 📁 Repository Structure

```
FAIRLEND-AI/
├── backend/
│   ├── api/                 # FastAPI app, routes and WebSocket hub
│   ├── core/                # Settings, authentication, security
│   ├── db/                  # SQLAlchemy models, sessions, migrations
│   ├── models/              # Pydantic schemas
│   ├── services/            # voice · ocr · intake · features · policy_engine
│   │                        # online_model · explain · counterfactual
│   │                        # plain_english · fairness · financial_stress
│   └── tests/               # Automated test suite
├── frontend/
│   ├── src/components/      # Landing, voice, forms, uploader, dashboard, simulator
│   └── dist/                # Compiled production bundle
├── config/                  # Policy rules, phrase dictionary, immutable features
├── docs/                    # Architecture, research, evaluation, limitations, demo script
├── launcher.py              # One-command local runner
├── run.bat · run.ps1        # Windows launchers
└── requirements.txt
```

---

## 📚 Documentation

| Document | What it covers |
|---|---|
| [Architecture](docs/ARCHITECTURE.md) | End-to-end system design and data pipelines |
| [Research](docs/RESEARCH.md) | Literature behind River, SHAP, counterfactuals and DPDP |
| [Evaluation](docs/EVALUATION.md) | Prequential protocol, calibration and user studies |
| [Limitations](docs/LIMITATIONS.md) | Known limits: cold start, selective labels, OCR and voice |
| [Decisions](docs/DECISIONS.md) | Architecture decision records |
| [Stress simulation](docs/STRESS_SIMULATION.md) | Scenario maths and assumptions |
| [Demo script](docs/DEMO_SCRIPT.md) | Step-by-step walkthrough for presentations |

---

## 🗺️ Roadmap

1. **Harden public deployment:** require authentication on the document-preview, privacy and live-update endpoints, add rate limiting and restrict CORS to known origins.
2. **Production database:** move from SQLite to PostgreSQL with persistent storage for uploaded documents.
3. **Dockerized deployment:** bundle Tesseract OCR so scanned documents work on the cloud.
4. **More document types:** PAN, Aadhaar-masked IDs, Form 16 and ITR, with stronger layout-aware extraction.
5. **OCR robustness:** measure how recognition errors on financial documents affect decision stability, and add uncertainty-aware validation.
6. **CI pipeline:** run the tests and the frontend build on every push with GitHub Actions.
7. **Broader language support:** extend voice and explanations to more Indian languages.

---

## 👥 Team

Final-year B.Tech capstone project, Artificial Intelligence and Data Science, Annasaheb Dange College of Engineering and Technology, Ashta.

| Name | Role | Profile |
|---|---|---|
| **Tasneem Momin** | Project lead and developer | [GitHub](https://github.com/tasneemmomin) |
| Teammate name | Role | Link |
| Teammate name | Role | Link |
| Teammate name | Role | Link |

**Project guide:** Prof. Name

---

## ⚖️ Disclaimer

FairLend AI is an academic research prototype for explainable, voice-assisted lending evaluation. It is not a registered NBFC or licensed banking software. All automated outputs are recommendations that require review and a final decision by a human loan officer. Do not enter real personal or financial data into the public demo.
