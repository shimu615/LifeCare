# LifeCare — Full-stack healthcare coordination demo

LifeCare is a learning/demo application for appointment coordination and medical-report organization. Its AI-assisted prioritization is **administrative decision support only**: it uses user-entered request labels and never diagnoses, determines clinical urgency, or replaces clinician judgement. A trained staff member must review every priority suggestion.

## Stack
- Frontend: React + Vite
- Backend: Node.js + Express
- Database: persistent local JSON database (`server/data/lifecare.json`) so it runs on Windows without native database build tools.
- Demo records are fictional.

## Requirements
Node.js 20+ and npm.

## Run on Windows PowerShell
```powershell
cd E:\shimu_project_folder\LifeCare_Full_Project
npm run install:all
npm run dev
```
Open http://localhost:5173. API runs at http://localhost:5000.

If you extract the ZIP into a different folder, `cd` to the folder that directly contains this `package.json` before running commands. Do not run `npm install` in the parent directory.

## Features
- Overview dashboard and appointment queue
- Create appointments with patient/contact details and patient-selected request category
- Explainable administrative priority suggestion (routine / review soon / staff review) with reasons
- Staff can change appointment status and confirm/correct priority
- Add, search, categorize and organize report metadata (the demo stores report text/notes, not uploaded clinical files)
- Seeded fictional data and persistent storage

## Safety and privacy
This is not a production medical-record system. Do not enter real patient information. No authentication, encryption, access control, backups, regulatory compliance, file upload, or clinical decision-making is implemented. Before real use, add identity/access management, encryption at rest/in transit, secure file storage, audit controls, retention policies, threat modeling, clinical governance and applicable legal/regulatory review. The priority helper is a transparent, rule-based prototype (not a trained AI model), not a validated medical triage system. It demonstrates where a future governed AI assistant could support staff workflow without making clinical decisions. Emergency symptoms should be directed to local emergency services, not this application.

## API
- `GET /api/health`
- `GET /api/dashboard`
- `GET /api/appointments`
- `POST /api/appointments`
- `PATCH /api/appointments/:id`
- `GET /api/reports`
- `POST /api/reports`
- `DELETE /api/reports/:id`

## Push to GitHub
```powershell
git init
git add .
git commit -m "Initial LifeCare full-stack project"
git branch -M main
git remote add origin https://github.com/shimu615/LifeCare.git
git push -u origin main
```
Create an empty repository named `LifeCare` under your GitHub account first. If `origin` already exists, use `git remote set-url origin https://github.com/shimu615/LifeCare.git`.
