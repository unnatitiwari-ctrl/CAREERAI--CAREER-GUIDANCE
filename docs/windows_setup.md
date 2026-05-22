# Windows Setup Guide
## CareerAI — AI-Powered Career Guidance Platform

This document explains how to set up the CareerAI platform on a Windows system using Command Prompt or PowerShell.

### 📋 Prerequisites
* **Node.js** (v18+) & **npm**
* **Python** (v3.11+) *Make sure to check "Add Python to PATH" during installation.*
* **MongoDB** (Local on port 27017, or a free MongoDB Atlas URI)
* **API Keys Needed**:
  * Google OAuth Client ID & Secret
  * Google Gemini API Key
  * Adzuna App ID & API Key
  * A random JWT secret string

---

### ⚙️ Backend Setup (FastAPI)

1. **Open Command Prompt** and navigate to the backend directory:
   ```cmd
   cd career-guidance\backend
   ```
2. **Create and activate a virtual environment**:
   ```cmd
   python -m venv venv
   venv\Scripts\activate
   ```
   *(If PowerShell gives a script execution error, run `Set-ExecutionPolicy Unrestricted -Scope CurrentUser` first)*
3. **Install python dependencies**:
   ```cmd
   pip install -r requirements.txt
   ```
4. **Download the NLP Model** (Required for the Resumer Scorer ML feature):
   ```cmd
   python -m spacy download en_core_web_sm
   ```
5. **Set up Environment Variables**:
   Create a `.env` file in the `backend` folder and add your keys:
   ```env
   GEMINI_API_KEY=your_gemini_api_key
   GOOGLE_CLIENT_ID=your_google_oauth_client_id
   GOOGLE_CLIENT_SECRET=your_google_oauth_client_secret
   JWT_SECRET=your_jwt_secret
   MONGODB_URL=mongodb://localhost:27017
   ADZUNA_APP_ID=your_adzuna_app_id
   ADZUNA_API_KEY=your_adzuna_api_key
   ADMIN_PASSWORD=your_custom_admin_password
   FRONTEND_URL=http://localhost:5173
   ```
6. **Start the server**:
   ```cmd
   uvicorn main:app --reload --port 8000
   ```
   *Leave this command prompt open and running.*

---

### ⚛️ Frontend Setup (React/Vite)

1. **Open a new Command Prompt** and navigate to the frontend:
   ```cmd
   cd career-guidance\frontend
   ```
2. **Install node dependencies**:
   ```cmd
   npm install
   ```
   *This pulls in React, Vite, Tailwind, Lucide, Axios, and **Framer Motion** (used for landing-page animations).*
3. **Set up Environment Variables**:
   Create a `.env` file in the `frontend` folder:
   ```env
   VITE_API_URL=http://localhost:8000
   ```
4. **Update Google Client ID (CRITICAL)**:
   Open the file `src\pages\Login.jsx`. On line 7, locate the `CLIENT_ID` variable and change it to match your own `GOOGLE_CLIENT_ID`:
   ```javascript
   const CLIENT_ID = 'your_google_oauth_client_id.apps.googleusercontent.com';
   ```
5. **Start the frontend server**:
   ```cmd
   npm run dev
   ```

You can now visit your app at `http://localhost:5173`!

---

### ✅ Quick Verify Checklist

After both servers are running, visit these URLs to confirm everything is wired up. The marketing pages are all public — no login required.

| URL                                | What you should see                                              |
| ---------------------------------- | ---------------------------------------------------------------- |
| `http://localhost:8000/health`     | `{"status":"healthy"}` JSON                                       |
| `http://localhost:5173/`           | Animated landing with the typing chat demo on the right          |
| `http://localhost:5173/features`   | Feature deep-dives with sample UI mockups                        |
| `http://localhost:5173/how-it-works` | Vertical 3-step timeline walkthrough                            |
| `http://localhost:5173/use-cases`  | Tailored sections (Students / Grads / Career Changers / Pros)    |
| `http://localhost:5173/faq`        | Categorized FAQ accordion                                        |
| `http://localhost:5173/login`      | Email/password + "Sign in with Google" buttons                   |

After signing in: chat, roadmap, jobs, profile, and resume pages should all load.

> Tip: toggle the theme button (top-right of the nav) to verify dark mode looks right on every page.
