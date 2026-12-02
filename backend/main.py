import json, os, time
from pathlib import Path
from fastapi import FastAPI
from fastapi.middleware.cors import CORSMiddleware
from pydantic import BaseModel, EmailStr, Field

app = FastAPI(title="Siam Portfolio API")
origins = os.getenv("ALLOWED_ORIGINS", "http://localhost:5173,http://127.0.0.1:5173").split(",")
app.add_middleware(CORSMiddleware, allow_origins=origins, allow_methods=["*"], allow_headers=["*"])

# ---- EDIT THIS: your real details (skill levels and stats are samples) ----
PROFILE = {
    "name": "Moshrur Ahmad Siam",
    "title": "Web Developer",
    "role": "CSE student at Netrokona University",
    "location": "Netrokona, Bangladesh",
    "bio": "I design and build responsive websites with React and FastAPI. Explore my live projects below.",
    "about": "I am a Computer Science and Engineering student at Netrokona University. I build responsive websites and web apps, from clean interfaces to the backend that powers them, and I deploy them so people can use them.",
    "email": "moshrurahmad@gmail.com",
    "links": {"whatsapp": "https://wa.me/8801799945349"},
    "phone": "+880 1799-945349",
    "services": [
        {"title": "Full-Stack Web Development", "desc": "End-to-end web apps with a React interface and a FastAPI backend.", "points": ["Authentication", "REST API design", "Deployment"]},
        {"title": "Frontend Development", "desc": "Responsive, accessible React interfaces that feel fast.", "points": ["Pixel-accurate layouts", "Mobile-first design", "Reusable components"]},
        {"title": "API Development", "desc": "Clean, documented FastAPI services for your apps to talk to.", "points": ["Input validation", "Auto-generated docs", "Secure endpoints"]},
        {"title": "Database Design", "desc": "Simple, reliable SQL schemas for your data.", "points": ["Table design", "Queries", "Data integrity"]},
        {"title": "Design to React", "desc": "Turn Figma or static mockups into working React code.", "points": ["Component reuse", "Animations", "Cross-browser support"]},
        {"title": "Bug Fixing & Optimization", "desc": "Fix errors and speed up existing websites.", "points": ["Performance tuning", "Code cleanup", "Bug resolution"]},
    ],
    "experience": [],
    "certs": [],
    "stats": [{"n": "5", "l": "Live projects"}, {"n": "React", "l": "Frontend"}, {"n": "FastAPI", "l": "Backend"}],
    "skills": [
        {"name": "React", "cat": "Frontend", "level": 80}, {"name": "JavaScript", "cat": "Frontend", "level": 80},
        {"name": "HTML & CSS", "cat": "Frontend", "level": 85}, {"name": "FastAPI", "cat": "Backend", "level": 75},
        {"name": "SQL", "cat": "Backend", "level": 70}, {"name": "Python", "cat": "Language", "level": 80},
        {"name": "C", "cat": "Language", "level": 75}, {"name": "C++", "cat": "Language", "level": 70},
    ],
    "education": [
        {"title": "B.Sc. in Computer Science & Engineering", "place": "Netrokona University", "status": "Ongoing"},
        {"title": "Higher Secondary Certificate (HSC)", "place": "Dhaka Imperial College", "status": "Completed"},
        {"title": "Secondary School Certificate (SSC)", "place": "Barhatta CKP Pilot High School", "status": "Completed"},
    ],
}
PROJECTS = [{'id': 1,
  'title': 'Movie Explorer',
  'summary': 'A movie browsing app where you can explore films, deployed on Vercel.',
  'stack': ['JavaScript', 'Vercel'],
  'category': 'Web App',
  'featured': True,
  'image': 'https://api.microlink.io/?url=https%3A%2F%2Fmovie-explorer-ten-blush.vercel.app%2Fmovies&screenshot=true&meta=false&embed=screenshot.url',
  'repo': '',
  'demo': 'https://movie-explorer-ten-blush.vercel.app/movies'},
 {'id': 2,
  'title': 'Portfolio Landing Page',
  'summary': 'A responsive developer portfolio page with specialties, projects, FAQ and contact sections.',
  'stack': ['HTML', 'CSS', 'Responsive'],
  'category': 'Frontend',
  'featured': False,
  'image': 'https://api.microlink.io/?url=https%3A%2F%2Fcomforting-kleicha-a85d08.netlify.app%2F&screenshot=true&meta=false&embed=screenshot.url',
  'repo': '',
  'demo': 'https://comforting-kleicha-a85d08.netlify.app/'},
 {'id': 3,
  'title': 'CoolQuest HVAC',
  'summary': 'A business website for an HVAC company with a quote form, services, reviews and team sections.',
  'stack': ['HTML', 'CSS', 'Responsive'],
  'category': 'Frontend',
  'featured': True,
  'image': 'https://api.microlink.io/?url=https%3A%2F%2Fteal-dasik-d42c7a.netlify.app%2F&screenshot=true&meta=false&embed=screenshot.url',
  'repo': '',
  'demo': 'https://teal-dasik-d42c7a.netlify.app/'},
 {'id': 4,
  'title': 'Product Landing Page',
  'summary': 'An online store landing page with a hero banner and product cards.',
  'stack': ['HTML', 'CSS', 'Responsive'],
  'category': 'Frontend',
  'featured': False,
  'image': 'https://api.microlink.io/?url=https%3A%2F%2Fsage-truffle-7e59be.netlify.app%2F&screenshot=true&meta=false&embed=screenshot.url',
  'repo': '',
  'demo': 'https://sage-truffle-7e59be.netlify.app/'},
 {'id': 5,
  'title': 'Bookmark Manager',
  'summary': 'A product landing page for a browser bookmarking extension, with features, downloads and FAQ.',
  'stack': ['HTML', 'CSS', 'Responsive'],
  'category': 'Frontend',
  'featured': False,
  'image': 'https://api.microlink.io/?url=https%3A%2F%2Fzesty-sunshine-02551a.netlify.app%2F&screenshot=true&meta=false&embed=screenshot.url',
  'repo': '',
  'demo': 'https://zesty-sunshine-02551a.netlify.app/'}]
MSG_FILE = Path(__file__).parent / "messages.jsonl"

class Message(BaseModel):
    name: str = Field(min_length=2, max_length=80)
    email: EmailStr
    subject: str = Field(default="", max_length=120)
    message: str = Field(min_length=10, max_length=2000)

class Chat(BaseModel):
    message: str = Field(max_length=300)

@app.get("/api/profile")
def profile(): return PROFILE

@app.get("/api/projects")
def projects(): return PROJECTS

@app.post("/api/contact")
def contact(m: Message):
    with MSG_FILE.open("a") as f:
        f.write(json.dumps({**m.model_dump(), "at": time.time()}) + "\n")
    return {"ok": True}

@app.post("/api/chat")
def chat(c: Chat):
    q, p = c.message.lower(), PROFILE
    if any(w in q for w in ["skill", "tech", "stack", "know"]):
        r = "Skills: " + ", ".join(s["name"] for s in p["skills"]) + "."
    elif "project" in q or "built" in q:
        r = "Projects: " + ", ".join(x["title"] for x in PROJECTS) + "."
    elif any(w in q for w in ["educat", "study", "college", "school", "universit"]):
        r = " ".join(f'{e["title"]} at {e["place"]}.' for e in p["education"])
    elif any(w in q for w in ["contact", "email", "hire", "reach"]):
        r = f'You can email {p["name"].split()[0]} at {p["email"]}.'
    elif "service" in q or "offer" in q:
        r = "Services: " + ", ".join(x["title"] for x in p["services"]) + "."
    else:
        r = f'Hi! I\'m {p["name"].split()[0]}\'s portfolio assistant. Ask about skills, projects, education or contact.'
    return {"reply": r}

@app.get("/api/health")
def health(): return {"status": "ok"}
