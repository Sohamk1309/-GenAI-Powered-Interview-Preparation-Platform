# InterviewAI: GenAI-Powered Interview Preparation Platform

Paste a job description, upload your resume (or describe yourself), and get a personalised interview preparation plan powered by Google Gemini:

- **Match score** for how well your profile fits the role
- **Technical and behavioral questions**, with why they are asked and how to answer
- **Skill gaps** ranked by severity
- **Day-by-day preparation plan**
- **Tailored resume** generated as a PDF

## Tech stack

| Part     | Stack |
| -------- | ----- |
| Frontend | React 19, React Router 7, Vite, Sass, Axios |
| Backend  | Node.js, Express 5, MongoDB (Mongoose), JWT cookie auth |
| AI       | Google Gemini (`@google/genai`) with Zod-typed JSON output |
| Hosting  | Vercel (one project, two services, see `vercel.json`) |

## Project structure

```
.
├── Frontend/          React app (Vite)
│   └── src/
│       ├── features/auth/        login, register, session
│       ├── features/interview/   home, report pages, API calls
│       └── lib/api.js            shared axios client
├── Backend/           Express API
│   └── src/
│       ├── routes/  controllers/  middlewares/  models/  services/
│       └── app.js                Express app (used by Vercel)
└── vercel.json        routes /api/* to Backend, everything else to Frontend
```

## Run locally

**1. Backend**

```bash
cd Backend
cp .env.example .env      # then fill in your values
npm install
npm run dev               # http://localhost:3000
```

**2. Frontend** (in a second terminal)

```bash
cd Frontend
npm install
npm run dev               # http://localhost:5173
```

The Vite dev server proxies `/api` to `http://localhost:3000`, so no extra config is needed.

## Environment variables

| Name                   | Where           | Description |
| ---------------------- | --------------- | ----------- |
| `MONGO_URI`            | Backend         | MongoDB connection string |
| `JWT_SECRET`           | Backend         | Secret used to sign login tokens |
| `GOOGLE_GENAI_API_KEY` | Backend         | Gemini API key |
| `CLIENT_URL`           | Backend (opt.)  | Extra allowed CORS origin |
| `VITE_API_URL`         | Frontend (opt.) | Only if the API is hosted on a different domain |

## Deploying to Vercel

1. Import the GitHub repo in Vercel. `vercel.json` configures both services.
2. In **Settings → Environment Variables**, add `MONGO_URI`, `JWT_SECRET` and `GOOGLE_GENAI_API_KEY`.
3. In **MongoDB Atlas → Network Access**, allow `0.0.0.0/0` (Vercel has no fixed IPs).
4. Push to `main`. Vercel redeploys automatically.

## API

| Method | Route | Auth | Description |
| ------ | ----- | ---- | ----------- |
| POST | `/api/auth/register` | | Create an account |
| POST | `/api/auth/login` | | Log in |
| GET  | `/api/auth/logout` | | Log out |
| GET  | `/api/auth/get-me` | ✓ | Current user |
| POST | `/api/interview` | ✓ | Generate a report (multipart: `jobDescription`, `selfDescription`, `resume` PDF) |
| GET  | `/api/interview` | ✓ | List my reports |
| GET  | `/api/interview/report/:id` | ✓ | Get one report |
| POST | `/api/interview/resume/pdf/:id` | ✓ | Download a tailored resume PDF |
