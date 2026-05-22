# CareerAI — AI-Powered Career Guidance Platform

An intelligent career mentorship platform that uses conversational AI to understand users, build personalized profiles, generate career roadmaps, analyze resumes, and recommend jobs.

## Tech Stack

| Layer     | Technology                                                          |
| --------- | ------------------------------------------------------------------- |
| Frontend  | React 19 + Vite, Tailwind CSS, Lucide Icons, Framer Motion          |
| Backend   | FastAPI, Python 3.11+                                               |
| Database  | MongoDB (via Motor async driver)                                    |
| AI        | Google Gemini API, spaCy (en_core_web_sm)                           |
| Auth      | JWT + Google OAuth 2.0                                              |
| Jobs      | Adzuna API                                                          |

---

## Local Development

### Prerequisites

- **Node.js** 18+ and npm
- **Python** 3.11+
- **MongoDB** (local or Atlas)
- API keys: Gemini, Google OAuth, Adzuna

### 1. Backend Setup

```bash
cd backend

# Create virtual environment
python -m venv venv
source venv/bin/activate   # macOS/Linux
# venv\Scripts\activate    # Windows

# Install dependencies
pip install -r requirements.txt
python -m spacy download en_core_web_sm

# Create .env file
cp .env.example .env       # or create manually with values below
```

Create `backend/.env`:

```env
GEMINI_API_KEY=your_gemini_api_key
GOOGLE_CLIENT_ID=your_google_client_id
GOOGLE_CLIENT_SECRET=your_google_client_secret
JWT_SECRET=your_jwt_secret_key
MONGODB_URL=mongodb://localhost:27017
ADZUNA_APP_ID=your_adzuna_app_id
ADZUNA_API_KEY=your_adzuna_api_key
ADMIN_PASSWORD=admin123
FRONTEND_URL=http://localhost:5173
```

```bash
# Start backend
uvicorn main:app --reload --port 8000
```

The API will be available at `http://localhost:8000` with docs at `http://localhost:8000/docs`.

### 2. Frontend Setup

```bash
cd frontend

# Install dependencies
npm install

# Create .env file
cp .env.example .env
# Default value points to localhost backend, no changes needed for local dev

# Start frontend
npm run dev
```

The app will be available at `http://localhost:5173`.

---

## Deployment

### Step 1: Deploy Backend on Render

1. **Push your code** to a GitHub repository

2. **Create a new Web Service** on [Render](https://render.com):
   - Connect your GitHub repo
   - Set **Root Directory** to `backend`
   - Render will auto-detect `render.yaml`, or you can configure manually:
     - **Build Command**: `pip install -r requirements.txt && python -m spacy download en_core_web_sm`
     - **Start Command**: `uvicorn main:app --host 0.0.0.0 --port $PORT`

3. **Set environment variables** in Render dashboard:

   | Variable             | Value                                  |
   | -------------------- | -------------------------------------- |
   | `GEMINI_API_KEY`     | Your Google Gemini API key             |
   | `GOOGLE_CLIENT_ID`   | Google OAuth Client ID                 |
   | `GOOGLE_CLIENT_SECRET` | Google OAuth Client Secret           |
   | `JWT_SECRET`         | A strong random secret string          |
   | `MONGODB_URL`        | Your MongoDB Atlas connection string   |
   | `ADZUNA_APP_ID`      | Adzuna API App ID                      |
   | `ADZUNA_API_KEY`     | Adzuna API Key                         |
   | `ADMIN_PASSWORD`     | Admin dashboard password               |
   | `FRONTEND_URL`       | Your Vercel URL (set after step 2)     |

4. **Deploy** — Render will build and start your backend

5. **Note the URL** — it will look like `https://careerai-backend.onrender.com`

### Step 2: Deploy Frontend on Vercel

1. **Create a new project** on [Vercel](https://vercel.com):
   - Import your GitHub repo
   - Set **Root Directory** to `frontend`
   - Framework Preset: **Vite**

2. **Set environment variable** in Vercel dashboard → Settings → Environment Variables:

   | Variable        | Value                                         |
   | --------------- | --------------------------------------------- |
   | `VITE_API_URL`  | `https://careerai-backend.onrender.com`        |

   > Replace with your actual Render backend URL from Step 1.

3. **Deploy** — Vercel will build and deploy your frontend

4. **Note the URL** — it will look like `https://careerai.vercel.app`

### Step 3: Connect Frontend ↔ Backend

After both are deployed, you need to tell each service about the other:

1. **Update Render** — Go back to your Render service and set:
   ```
   FRONTEND_URL = https://careerai.vercel.app
   ```
   This allows CORS from your Vercel frontend.

2. **Update Google OAuth** — In [Google Cloud Console](https://console.cloud.google.com):
   - Add your Vercel URL to **Authorized JavaScript origins**
   - Add your Vercel URL to **Authorized redirect URIs**

3. **Redeploy** — Trigger a redeploy on Render so the CORS changes take effect

### Step 4: Verify

1. Visit your Vercel frontend URL
2. You should see the landing page
3. Sign up / log in — both Google and email should work
4. Test the chat, resume analyzer, and other features

---

## Environment Variables Reference

### Backend (Render)

| Variable             | Required | Description                          |
| -------------------- | -------- | ------------------------------------ |
| `GEMINI_API_KEY`     | ✅       | Google Gemini API key                |
| `GOOGLE_CLIENT_ID`   | ✅       | Google OAuth 2.0 Client ID          |
| `GOOGLE_CLIENT_SECRET` | ✅     | Google OAuth 2.0 Client Secret      |
| `JWT_SECRET`         | ✅       | Secret key for signing JWT tokens    |
| `MONGODB_URL`        | ✅       | MongoDB connection string            |
| `ADZUNA_APP_ID`      | ✅       | Adzuna job search API App ID         |
| `ADZUNA_API_KEY`     | ✅       | Adzuna job search API Key            |
| `ADMIN_PASSWORD`     | ❌       | Admin dashboard password (default: admin123) |
| `FRONTEND_URL`       | ✅       | Deployed frontend URL for CORS       |

### Frontend (Vercel)

| Variable        | Required | Description                          |
| --------------- | -------- | ------------------------------------ |
| `VITE_API_URL`  | ✅       | Backend API URL (Render service URL) |

---

## Features

- 🤖 **AI Career Mentor** — Conversational AI that learns your background, skills, and goals
- 📊 **Smart Profile Building** — Profile built automatically through natural conversation
- 🗺️ **Career Roadmap** — AI-generated step-by-step career plan with resources
- 📄 **Resume ATS Analyzer** — Upload PDF/DOCX/TXT for instant ATS scoring and feedback
- 💼 **Job Matching** — Real-time job recommendations based on your profile
- 🌐 **Marketing Site** — Public landing + Features, How It Works, Use Cases, and FAQ pages with animations, an interactive chat demo, and a testimonial carousel (no login required)
- 🌙 **Dark Mode** — Full light/dark theme toggle across the entire app
- 🔐 **Auth** — Google OAuth + email/password authentication
- 🛡️ **Admin Dashboard** — View all users, profiles, and roadmaps



# CareerAI---Career-Guidance-System
 CareerAI is an AI-powered career guidance system that helps users choose suitable career paths based on their skills, interests, and goals. It provides personalized career recommendations, skill development suggestions, and insights into job trends and future opportunities.
>>>>>>> 066a1f9e6ef4cb871663dfddbb347b99ed370366

