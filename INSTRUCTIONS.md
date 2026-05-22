# CareerAI — Setup & Daily Usage Guide

## What Is This?

CareerAI is an AI-powered career guidance platform. It chats with you to build your career profile, generates personalized roadmaps, analyzes resumes for ATS compatibility, and recommends jobs.

---

## FIRST-TIME SETUP (do this once only)

### Step 1 — Install Prerequisites

Download and install all three. Keep all default options during installation.

| Software | Download Link | Version |
|---|---|---|
| **Node.js** | https://nodejs.org (click LTS) | 18 or newer |
| **Python** | https://www.python.org/downloads/ | 3.11 or newer |
| **Git** | https://git-scm.com/download/win | Any |

> **Important for Python:** During install, check the box that says **"Add Python to PATH"** before clicking Install Now.

After installing, open Command Prompt and verify:
```cmd
node --version
python --version
git --version
```
All three should print a version number. If any says "not found", restart your computer and try again.

---

### Step 2 — Collect Your API Keys

You need accounts on four services. All have free tiers.

---

#### A. MongoDB Atlas (your database)

1. Go to https://cloud.mongodb.com → Sign Up free
2. Create a free **M0** cluster (pick any region)
3. **Create a database user:**
   - Left sidebar → Database Access → Add New Database User
   - Choose Password authentication
   - Username: `career_user` · Password: make a strong one, save it
   - Role: Atlas Admin → Add User
4. **Allow all IPs:**
   - Left sidebar → Network Access → Add IP Address → Allow Access From Anywhere → Confirm
5. **Get connection string:**
   - Left sidebar → Database → Connect → Drivers
   - Copy the string — looks like: `mongodb+srv://career_user:PASSWORD@cluster0.xxxxx.mongodb.net`
   - Replace `PASSWORD` with your actual password

Save this full string — it is your `MONGODB_URL`.

---

#### B. Google OAuth + Gemini (login and AI)

**Gemini API Key:**
1. Go to https://aistudio.google.com/app/apikey
2. Sign in with your Google account
3. Click **Create API Key** → copy it

This is your `GEMINI_API_KEY`.

**Google OAuth (for "Sign in with Google"):**
1. Go to https://console.cloud.google.com
2. Top bar → Select a project → **New Project** → name it `CareerAI` → Create
3. Left menu → APIs & Services → Library → search **Google Identity Toolkit API** → Enable
4. Left menu → APIs & Services → Credentials → **+ Create Credentials → OAuth Client ID**
   - If it asks to configure a consent screen first:
     - User Type: External → Create
     - App name: `CareerAI` · Support email: your email → Save and Continue × 3
5. Back to create the credential:
   - Application type: **Web application**
   - Name: `CareerAI Web`
   - Authorized JavaScript origins → **+ Add URI:**
     ```
     http://localhost:5173
     ```
   - Authorized redirect URIs → **+ Add URI:**
     ```
     http://localhost:5173
     ```
   - Click **Create**
6. A popup shows your **Client ID** and **Client Secret** — save both

`GOOGLE_CLIENT_ID` = the long string ending in `.apps.googleusercontent.com`
`GOOGLE_CLIENT_SECRET` = starts with `GOCSPX-`

---

#### C. Adzuna (job search)

1. Go to https://developer.adzuna.com → Register free
2. After login → Dashboard → API Access Details
3. Copy your **App ID** and **App Key**

`ADZUNA_APP_ID` = the App ID
`ADZUNA_API_KEY` = the App Key

---

### Step 3 — Generate a JWT Secret

Open Command Prompt and run:
```cmd
python -c "import secrets; print(secrets.token_hex(32))"
```
Copy the output — this is your `JWT_SECRET`.

---

### Step 4 — Create the .env Files

#### Backend — open `backend\.env.example`, save a copy as `backend\.env`

```cmd
cd path\to\career-guidance\backend
copy .env.example .env
notepad .env
```

Fill in every line:
```
GEMINI_API_KEY=          ← paste your Gemini key
GOOGLE_CLIENT_ID=        ← paste your OAuth Client ID
GOOGLE_CLIENT_SECRET=    ← paste your OAuth Client Secret
JWT_SECRET=              ← paste the random string from Step 3
MONGODB_URL=             ← paste your Atlas connection string
ADZUNA_APP_ID=           ← paste your Adzuna App ID
ADZUNA_API_KEY=          ← paste your Adzuna App Key
ADMIN_PASSWORD=          ← choose any password for the admin panel
FRONTEND_URL=http://localhost:5173
```

Save and close Notepad.

#### Frontend — open `frontend\.env.example`, save a copy as `frontend\.env`

```cmd
cd path\to\career-guidance\frontend
copy .env.example .env
notepad .env
```

Fill in:
```
VITE_API_URL=http://localhost:8000
VITE_GOOGLE_CLIENT_ID=   ← paste the same Client ID from above
```

Save and close.

---

### Step 5 — Install Dependencies

Open Command Prompt. Run these commands one by one:

**Backend:**
```cmd
cd path\to\career-guidance\backend
python -m venv venv
venv\Scripts\activate
pip install -r requirements.txt
python -m spacy download en_core_web_sm
```

> `pip install` takes 3–5 minutes. Wait for it to finish.

**Frontend:**
```cmd
cd path\to\career-guidance\frontend
npm install
```

> `npm install` takes 1–2 minutes. It pulls in React, Vite, Tailwind, Lucide, Axios, and **Framer Motion** (used for landing-page animations).

---

### Step 6 — First Run & Verify

Open **two** Command Prompt windows:

**Window 1 (Backend):**
```cmd
cd path\to\career-guidance\backend
venv\Scripts\activate
uvicorn main:app --reload --port 8000
```
Wait for: `✅ Database indexes created` and `Uvicorn running on http://127.0.0.1:8000`

**Window 2 (Frontend):**
```cmd
cd path\to\career-guidance\frontend
npm run dev
```
Wait for: `Local: http://localhost:5173/`

Open http://localhost:5173 in your browser. You should see the CareerAI landing page.

**Quick checks:**
- http://localhost:8000/health → should show `{"status":"healthy"}`
- http://localhost:5173/ → animated landing with the live typing chat demo
- http://localhost:5173/features → feature deep-dives (no login required)
- http://localhost:5173/how-it-works → step-by-step timeline (no login required)
- http://localhost:5173/use-cases → tailored use cases (no login required)
- http://localhost:5173/faq → categorized FAQ accordion (no login required)
- Register with email → should work
- Sign in with Google → browser popup should appear
- Admin panel at http://localhost:5173/admin → log in with your `ADMIN_PASSWORD`

---

## DAILY USE — Starting the App

Every time you want to use CareerAI, open **two** Command Prompt windows:

### Window 1 — Backend
```cmd
cd path\to\career-guidance\backend
venv\Scripts\activate
uvicorn main:app --reload --port 8000
```

### Window 2 — Frontend
```cmd
cd path\to\career-guidance\frontend
npm run dev
```

Then open **http://localhost:5173** in your browser.

---

## DAILY USE — Stopping the App

Click into each CMD window and press **Ctrl + C**, then close the window.

Or just close both black CMD windows directly — the servers stop immediately.

---

## MAKE A SHORTCUT (optional — do this once location is final)

Once you know the folder won't move, create a file called `start-careerai.bat` on your Desktop:

1. Right-click Desktop → New → Text Document → rename it `start-careerai.bat`
2. Right-click it → Edit → paste this (replace the path with yours):

```bat
@echo off
start "CareerAI Backend" cmd /k "cd /d C:\full\path\to\career-guidance\backend && venv\Scripts\activate && uvicorn main:app --reload --port 8000"
timeout /t 4 /nobreak >nul
start "CareerAI Frontend" cmd /k "cd /d C:\full\path\to\career-guidance\frontend && npm run dev"
timeout /t 5 /nobreak >nul
start "" "http://localhost:5173"
```

3. Save and close.

Double-click `start-careerai.bat` anytime → both servers start and the browser opens automatically.

To stop: close the two black windows it opened.

---

## THINGS YOU NEVER NEED TO DO AGAIN

These are one-time only:

| Done once | Command |
|---|---|
| Create virtual environment | `python -m venv venv` |
| Install Python packages | `pip install -r requirements.txt` |
| Download spaCy model | `python -m spacy download en_core_web_sm` |
| Install Node packages | `npm install` |
| Create `.env` files | Copy from `.env.example` and fill in |

The only two commands you run every time are `uvicorn` and `npm run dev`.

---

## FEATURES

### Public marketing pages (no login required)

| Page | URL | What's there |
|---|---|---|
| **Landing** | http://localhost:5173/ | Animated hero with a live typing chat demo, stats counters, interactive scenario picker, testimonial carousel, FAQ preview, gradient CTA |
| **Features** | http://localhost:5173/features | Deep-dive sections on each tool (mentor, profile, roadmap, resume, jobs) with sample UI mockups |
| **How It Works** | http://localhost:5173/how-it-works | Vertical 3-step timeline + "why no forms" explainer + privacy note |
| **Use Cases** | http://localhost:5173/use-cases | Tailored sections for Students / Recent Graduates / Career Changers / Working Professionals |
| **FAQ** | http://localhost:5173/faq | ~20 questions across General, Privacy, AI, Resume/Jobs, and Account categories |

> Once you log in, hitting any of these public URLs auto-redirects you to `/chat`.

### Logged-in features

| Feature | How to use |
|---|---|
| **AI Chat** | Go to Chat → talk naturally, the AI builds your profile automatically |
| **Career Roadmap** | Once profile is 40%+ complete → Roadmap page → Generate |
| **Resume Analyzer** | Go to Resume Analyzer → upload PDF/DOCX/TXT → get ATS score |
| **Job Recommendations** | Go to Jobs → shows roles matching your profile |
| **Profile** | Go to Profile → see everything the AI has learned about you |
| **Admin Panel** | Go to http://localhost:5173/admin → enter your ADMIN_PASSWORD |

---

## TROUBLESHOOTING

**`venv\Scripts\activate` gives a red error in PowerShell:**
```powershell
Set-ExecutionPolicy -ExecutionPolicy RemoteSigned -Scope CurrentUser
```
Then try again.

**`python` not found:**
Close all CMD windows, reopen one, try again. If still failing, reinstall Python and check "Add to PATH".

**Port already in use:**
```cmd
netstat -ano | findstr :8000
taskkill /PID <number shown> /F
```
Do the same with `:5173` if needed.

**`pip install` fails with SSL error:**
```cmd
pip install --trusted-host pypi.org --trusted-host files.pythonhosted.org -r requirements.txt
```

**MongoDB connection fails (SSL error):**
Go to MongoDB Atlas → Network Access → make sure `0.0.0.0/0` is listed. If not, add it.

**Google login popup doesn't appear:**
Make sure `http://localhost:5173` is listed under Authorized JavaScript origins in Google Cloud Console.

**AI chat not responding:**
Check that `GEMINI_API_KEY` is correctly set in `backend\.env` with no spaces around the `=`.

---

## IMPORTANT FILES

```
career-guidance/
├── backend/
│   ├── .env          ← YOUR CREDENTIALS (never share this file)
│   ├── .env.example  ← blank template (safe to share)
│   └── venv/         ← Python packages (created by you, not shared)
├── frontend/
│   ├── .env          ← YOUR CREDENTIALS (never share this file)
│   ├── .env.example  ← blank template (safe to share)
│   └── node_modules/ ← JS packages (created by npm install, not shared)
└── INSTRUCTIONS.md   ← this file
```

> Never share your `.env` files with anyone. They contain your API keys.
