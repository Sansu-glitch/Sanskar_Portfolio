# Sanskar Portfolio – AI assistant integration

This add-on targets the existing React/TypeScript/Vite portfolio at
https://github.com/Sansu-glitch/Sanskar_Portfolio. It is not a full repository copy.
No existing portfolio assets are included or replaced.

## 1. Apply the files

Download and extract this archive. Copy its contents into your existing
Sanskar_Portfolio directory (merge the src/components folders; do not replace the
whole src folder). Run from the portfolio root in PowerShell:

    python integrate_ai.py

This adds the component import and a conditional mount inside Series in src/App.tsx,
after the home-stage block and before the Suspense overlays, and adds ignore rules.
It does not replace App.tsx. Alternatively import manually:

    import PortfolioChat from './components/PortfolioChat';

Immediately above `<Suspense fallback={null}>` add:

    {stage === 'home' && !playing && !project && !resumeOpen && <PortfolioChat />}

The widget appears when the selected portfolio profile opens; it hides during
intro, project and resume overlays. Its chat resets when unmounted.

## 2. Start the FastAPI backend (PowerShell)

From the repository root:

    cd backend
    python -m venv .venv
    .\.venv\Scripts\python.exe -m pip install -r requirements.txt
    Copy-Item .env.example .env

Open backend/.env in your editor and replace the placeholder with a real Groq key
from https://console.groq.com/keys. Do not share the key or add it to Git.
The backend uses the existing public/assets/Sanskar_Singh_Resume.pdf and reads
it once on startup per worker. Review the PDF first: its extracted text is
sent to Groq for parsing. Remove any details you do not want processed.
The assistant attempts to avoid exposing contact information but this is not a
guaranteed privacy filter. Use a public-only resume.

    .\.venv\Scripts\python.exe -m uvicorn main:app --reload --host 127.0.0.1 --port 8000

Open http://127.0.0.1:8000/docs, expand POST /chat, click Try it out, enter
{"question":"What are Sanskar's skills?"}, and Execute.
GET /health should return {"status":"ok"}. If startup fails, check the key,
model access, network, and PDF path. Restart after replacing the resume.

## 3. Start frontend (second PowerShell, from repository root)

    Copy-Item .env.ai.example .env.local
    npm install
    npm run dev

If .env.local already exists, add VITE_API_URL=http://127.0.0.1:8000 manually
instead of replacing it. Open the Vite URL, select a profile, and click Ask AI.
If Vite uses a different port, add that origin to backend/.env ALLOWED_ORIGINS
and restart the backend.

## 4. Deploy

The repository's existing portfolio is on Vercel. Keep that deployment.
Deploy the backend as a Python web service (e.g., Render) using the same Git
repository and its root directory so the public/assets PDF is present. Configure:

Build command:
    pip install -r backend/requirements.txt

Start command:
    uvicorn --app-dir backend main:app --host 0.0.0.0 --port $PORT

Service environment variables:
    GROQ_API_KEY=<your real key, entered privately in the service dashboard>
    GROQ_MODEL=openai/gpt-oss-120b
    ALLOWED_ORIGINS=https://sanskar-portfolio-beige.vercel.app
    CHAT_REQUESTS_PER_MINUTE=20

Use the actual frontend origin if different. Test the deployed /health and /chat.
In Vercel project environment variables set VITE_API_URL to the deployed backend
HTTPS origin, with no /chat suffix. Redeploy Vercel. Never put GROQ_API_KEY in a
VITE_ variable (all such variables are exposed in browser builds).

The public API uses a basic per-process shared limit to reduce usage. CORS is
not authentication and does not prevent non-browser requests. Before significant
public traffic, add a shared server-side rate limiter and provider usage limits.
The chat is stateless: questions are answered independently, not as conversation history.
The prompt reduces unsupported answers, but does not guarantee accuracy.

## 5. Commit

Review git status and git diff. Confirm no API key is tracked. Stage only the
new integration files and intended changes, commit, and push via your own GitHub
account. This archive does not modify GitHub automatically.
