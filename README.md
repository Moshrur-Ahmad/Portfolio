# Siam Portfolio (React + FastAPI)

## Run locally
Backend:  cd backend && pip install -r requirements.txt && uvicorn main:app --reload
Frontend: cd frontend && cp .env.example .env && npm install && npm run dev
Open http://localhost:5173 (API docs: http://localhost:8000/docs)

## Customize
Edit PROFILE and PROJECTS in backend/main.py (email, links, skill levels, stats, projects).
Profile photo: copy your picture into frontend/src/assets/ and set PHOTO_PATH at the top of frontend/src/App.jsx (default ./assets/profile.jpg).
Contact form: frontend/.env holds VITE_WEB3FORMS_KEY. Restart `npm run dev` after changing it.

## Deploy (free)
1. Push this folder to GitHub.
2. Backend on Render.com: New Web Service, root dir `backend`,
   build `pip install -r requirements.txt`, start `uvicorn main:app --host 0.0.0.0 --port $PORT`.
   Env var: ALLOWED_ORIGINS=https://YOUR-SITE.vercel.app
3. Frontend on Vercel.com: import repo, root dir `frontend`, framework Vite.
   Env var: VITE_API_URL=https://YOUR-API.onrender.com
4. Redeploy the frontend after setting the variable.
