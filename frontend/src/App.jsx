import { useEffect, useRef, useState } from "react";
import data from "./data.json";

const API = import.meta.env.VITE_API_URL || "http://localhost:8000";
const KEY = import.meta.env.VITE_WEB3FORMS_KEY || "6b71a55f-0a62-493d-8246-0753349faaba";

/* ------------------------------------------------------------------
   YOUR PROFILE PICTURE
   Put your photo in the folder  frontend/src/assets/  and write its
   file name below. Example: "./assets/me.jpg"
   If the file is missing, the site shows your initials instead.
------------------------------------------------------------------- */
const PHOTO_PATH = "./assets/profile.jpg";
const profilePic = new URL(PHOTO_PATH, import.meta.url).href;

const FALLBACK = data.profile;
const NAV = [
  ["home", "Home", "home"], ["about", "About", "user"], ["skills", "Skills", "code"],
  ["projects", "Projects", "folder"], ["services", "Services", "layers"],
  ["education", "Journey", "briefcase"], ["contact", "Contact", "mail"],
];
const COLORS = [["#34D399", "#22D3EE"], ["#FBBF24", "#FB923C"], ["#38BDF8", "#6366F1"], ["#2DD4BF", "#A3E635"], ["#F472B6", "#FB923C"]];

const PATHS = {
  home: "M3 11l9-8 9 8v10a1 1 0 0 1-1 1h-5v-7H9v7H4a1 1 0 0 1-1-1z",
  user: "M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21c0-4 4-6 8-6s8 2 8 6",
  code: "M8 7l-5 5 5 5M16 7l5 5-5 5",
  folder: "M3 7a2 2 0 0 1 2-2h4l2 2h8a2 2 0 0 1 2 2v8a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z",
  briefcase: "M5 7h14a2 2 0 0 1 2 2v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zM9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2",
  mail: "M5 5h14a2 2 0 0 1 2 2v10a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2zM3 7l9 6 9-6",
  pin: "M12 21s7-6.2 7-11a7 7 0 1 0-14 0c0 4.8 7 11 7 11zM12 12.5a2.5 2.5 0 1 0 0-5 2.5 2.5 0 0 0 0 5z",
  chat: "M21 15a2 2 0 0 1-2 2H8l-5 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z",
  whatsapp: "M21 12a8 8 0 0 1-11.8 7L4 20l1.2-4.6A8 8 0 1 1 21 12z",
  send: "M22 2L11 13M22 2l-7 20-4-9-9-4z",
  arrow: "M5 12h14M13 6l6 6-6 6",
  cap: "M2 9l10-5 10 5-10 5zM6 11v5c0 1.5 3 3 6 3s6-1.5 6-3v-5",
  spark: "M12 3l2 5 5 2-5 2-2 5-2-5-5-2 5-2z",
  layers: "M12 3l9 5-9 5-9-5zM3 13l9 5 9-5",
  award: "M12 14a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 13.5L7 22l5-3 5 3-1.5-8.5",
  close: "M6 6l12 12M18 6L6 18",
  github: "M9 19c-4 1.5-4-2-6-2m12 4v-3.5c0-1 .1-1.4-.5-2 2.8-.3 5.5-1.4 5.5-6a4.6 4.6 0 0 0-1.3-3.2 4.2 4.2 0 0 0-.1-3.2s-1.1-.3-3.5 1.3a12 12 0 0 0-6.2 0C6.5 2.8 5.4 3.1 5.4 3.1a4.2 4.2 0 0 0-.1 3.2A4.6 4.6 0 0 0 4 9.5c0 4.6 2.7 5.7 5.5 6-.6.6-.6 1.2-.5 2V21",
  link: "M10 14a5 5 0 0 0 7 0l3-3a5 5 0 0 0-7-7l-1 1M14 10a5 5 0 0 0-7 0l-3 3a5 5 0 0 0 7 7l1-1",
};
const Icon = ({ n, size = 18 }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={PATHS[n]} /></svg>
);

function useApi(path, fallback) {
  const [d, setD] = useState(fallback);
  useEffect(() => { fetch(API + path).then(r => r.json()).then(setD).catch(() => {}); }, [path]);
  return d;
}

const Title = ({ tag, a, b }) => (
  <div className="title"><span className="tag">{tag}</span><h2>{a} <span className="grad">{b}</span></h2></div>
);

function Photo({ name, className = "", children }) {
  const [broken, setBroken] = useState(false);
  const initials = name.split(" ").map(w => w[0]).slice(0, 2).join("");
  return (
    <div className={"photo " + className}>
      <div className="frame">
        {broken
          ? <div className="initials" aria-label={name}>{initials}</div>
          : <img src={profilePic} alt={name} onError={() => setBroken(true)} />}
      </div>
      {children}
    </div>
  );
}

function Chat() {
  const [open, setOpen] = useState(false);
  const [msgs, setMsgs] = useState([{ me: false, t: "Hi! Ask me about skills, projects, education or contact." }]);
  const [v, setV] = useState("");
  const end = useRef(null);
  useEffect(() => { end.current?.scrollIntoView({ block: "end" }); }, [msgs, open]);
  const send = async () => {
    const t = v.trim(); if (!t) return;
    setMsgs(m => [...m, { me: true, t }]); setV("");
    try {
      const r = await fetch(API + "/api/chat", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ message: t }) });
      const { reply } = await r.json(); setMsgs(m => [...m, { me: false, t: reply }]);
    } catch { setMsgs(m => [...m, { me: false, t: "The chat server is offline. Please use the contact form." }]); }
  };
  return (<>
    {open && <div className="chat" role="dialog" aria-label="Portfolio chat">
      <div className="chat-h"><b>Portfolio Chat</b><small>Ask me anything</small><button onClick={() => setOpen(false)} aria-label="Close chat"><Icon n="close" size={16} /></button></div>
      <div className="chat-b">{msgs.map((m, i) => <p key={i} className={m.me ? "me" : ""}>{m.t}</p>)}<div ref={end} /></div>
      <div className="chat-f"><input value={v} onChange={e => setV(e.target.value)} onKeyDown={e => e.key === "Enter" && send()} placeholder="Type your question…" aria-label="Your question" /><button onClick={send}>Send</button></div>
    </div>}
    <button className="fab" onClick={() => setOpen(!open)} aria-label={open ? "Close chat" : "Open chat"}><Icon n={open ? "close" : "chat"} size={22} /></button>
  </>);
}

const EMPTY = { name: "", email: "", subject: "", message: "", botcheck: "" };

function Contact({ email }) {
  const [f, setF] = useState(EMPTY);
  const [s, setS] = useState({ k: "", t: "" });
  const [busy, setBusy] = useState(false);
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const mailto = () => `mailto:${email}?subject=${encodeURIComponent(f.subject || "Portfolio message")}&body=${encodeURIComponent(`${f.message}\n\n${f.name} (${f.email})`)}`;

  // 1) Web3Forms -> your Gmail   2) your FastAPI backend   3) manual email link
  const viaWeb3Forms = async () => {
    const r = await fetch("https://api.web3forms.com/submit", {
      method: "POST",
      headers: { "Content-Type": "application/json", Accept: "application/json" },
      body: JSON.stringify({ access_key: KEY, name: f.name, email: f.email, subject: f.subject || "New portfolio message", from_name: "Portfolio website", message: f.message, botcheck: f.botcheck }),
    });
    const j = await r.json().catch(() => ({}));
    if (!r.ok || !j.success) throw new Error(j.message || "Web3Forms rejected the message");
  };
  const viaBackend = async () => {
    const r = await fetch(API + "/api/contact", { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ name: f.name, email: f.email, subject: f.subject, message: f.message }) });
    if (!r.ok) throw new Error("Backend unavailable");
  };
  const send = async () => {
    if (busy) return;
    if (f.name.trim().length < 2 || !/^\S+@\S+\.\S+$/.test(f.email) || f.message.trim().length < 10) {
      setS({ k: "err", t: "Enter your name, a valid email and a message of at least 10 characters." }); return;
    }
    if (f.botcheck) return;
    setBusy(true); setS({ k: "", t: "Sending…" });
    let how = "", why = "";
    if (KEY) { try { await viaWeb3Forms(); how = "email"; } catch (e) { why = e.message; console.warn("Web3Forms:", e.message); } }
    if (!how) { try { await viaBackend(); how = "backend"; } catch (e) { console.warn("Backend:", e.message); } }
    setBusy(false);
    if (how === "email") { setS({ k: "ok", t: "Message sent. I'll reply by email." }); setF(EMPTY); }
    else if (how === "backend") { setS({ k: "err", t: `Email delivery failed${why ? " (" + why + ")" : ""}. Your message was only saved on the backend, in backend/messages.jsonl. It was not emailed.` }); setF(EMPTY); }
    else setS({ k: "err", t: `The message could not be sent${why ? " (" + why + ")" : ""}.`, link: true });
  };

  return (<div className="glass form">
    <h3>Send me a message</h3>
    <div className="two"><label>Your name<input value={f.name} onChange={set("name")} placeholder="Your full name" autoComplete="name" /></label><label>Your email<input type="email" value={f.email} onChange={set("email")} placeholder="name@example.com" autoComplete="email" /></label></div>
    <label>Subject<input value={f.subject} onChange={set("subject")} placeholder="Project inquiry or job opportunity" /></label>
    <label>Message<textarea rows="5" value={f.message} onChange={set("message")} placeholder="Tell me about your project…" /></label>
    <input className="hp" tabIndex="-1" autoComplete="off" aria-hidden="true" value={f.botcheck} onChange={set("botcheck")} name="botcheck" />
    <button className="btn grad-btn wide" onClick={send} disabled={busy}>{busy ? "Sending…" : "Send message"} <Icon n="send" size={16} /></button>
    {s.t && <p role="status" className={s.k}>{s.t} {s.link && <a href={mailto()}>Send it with your email app instead</a>}</p>}
  </div>);
}

export default function App() {
  const p = useApi("/api/profile", FALLBACK);
  const projects = useApi("/api/projects", data.projects);
  const [cat, setCat] = useState("All");
  const [filter, setFilter] = useState("All");
  const [active, setActive] = useState("home");
  useEffect(() => {
    const io = new IntersectionObserver(es => es.forEach(e => e.isIntersecting && setActive(e.target.id)), { rootMargin: "-45% 0px -50% 0px" });
    NAV.forEach(([id]) => { const el = document.getElementById(id); el && io.observe(el); });
    return () => io.disconnect();
  }, [p, projects]);
  const cats = ["All", ...new Set(p.skills.map(s => s.cat))];
  const stacks = ["All", ...new Set(projects.flatMap(x => x.stack))];
  const first = p.name.split(" ")[0];
  const initials = p.name.split(" ").map(w => w[0]).slice(0, 2).join("");
  const exp = p.experience || [];
  const statIcons = ["folder", "code", "layers"];
  const socials = ["github", "linkedin", "facebook", "whatsapp"].filter(k => p.links[k]);
  const socialIcon = { github: "github", linkedin: "link", facebook: "link", whatsapp: "whatsapp" };

  return (<>
    <header className="nav">
      <a href="#home" className="logo"><span className="mark">{initials}</span><span>{first.toLowerCase()}<span className="grad">.dev</span></span></a>
      <nav aria-label="Sections">{NAV.map(([id, label, ic]) => <a key={id} href={"#" + id} className={active === id ? "on" : ""}><Icon n={ic} size={15} />{label}</a>)}</nav>
      <a href="#contact" className="btn outline sm">Let's talk <Icon n="spark" size={14} /></a>
    </header>

    <section id="home" className="hero">
      <div className="hero-text">
        <p className="avail"><i /> Available for new projects</p>
        <p className="hello">Hello, I'm {p.name}</p>
        <h1>{p.title} who builds sites <span className="grad">people enjoy using</span></h1>
        <p className="lead">{p.bio}</p>
        <div className="row"><a className="btn grad-btn" href="#projects">View my work <Icon n="arrow" size={16} /></a><a className="btn dark" href="#contact"><Icon n="mail" size={16} /> Contact me</a></div>
        <div className="row circles">{socials.map(k => <a key={k} href={p.links[k]} aria-label={k} target="_blank" rel="noopener noreferrer"><Icon n={socialIcon[k]} size={18} /></a>)}<a href={`mailto:${p.email}`} aria-label="Email"><Icon n="mail" size={18} /></a></div>
      </div>
      <Photo name={p.name} className="hero-photo">
        {p.skills.slice(0, 3).map((k, i) => <span key={k.name} className={"orb o" + (i + 1)}>{k.name}</span>)}
      </Photo>
    </section>

    <section id="about" className="sec">
      <Title tag="Get to know me" a="About" b="me" />
      <div className="two big top">
        <Photo name={p.name} className="mini"><span className="ptag bottom"><Icon n="pin" size={13} /> {p.location}</span></Photo>
        <div className="stack">
          <div className="glass tint about"><h3>{p.name}</h3><p className="mute">{p.role}</p><p>{p.about}</p></div>
          <div className="stats">{p.stats.map((s, i) => <div className="glass" key={s.l}><i className="ico" style={{ "--c1": COLORS[i][0], "--c2": COLORS[i][1] }}><Icon n={statIcons[i % 3]} size={16} /></i><strong>{s.n}</strong><span>{s.l}</span></div>)}</div>
          {p.education[0] && <div className="glass edu"><i className="ico" style={{ "--c1": "#8B5CF6", "--c2": "#6366F1" }}><Icon n="cap" size={18} /></i><div><small>Education</small><b>{p.education[0].title}</b><span className="mute">{p.education[0].place}</span></div></div>}
        </div>
      </div>
    </section>

    <section id="skills" className="sec">
      <Title tag="My tech stack" a="Skills &" b="Technologies" />
      <div className="tabs">{cats.map(c => <button key={c} className={cat === c ? "act" : ""} onClick={() => setCat(c)}>{c}</button>)}</div>
      <div className="grid">{p.skills.filter(s => cat === "All" || s.cat === cat).map((s, i) => { const c = COLORS[i % COLORS.length]; return (
        <div className="glass skill" key={s.name} style={{ "--c1": c[0], "--c2": c[1], "--v": s.level }}>
          <div className="ring" role="progressbar" aria-label={s.name} aria-valuenow={s.level} aria-valuemin="0" aria-valuemax="100"><span>{s.level}%</span></div>
          <div><b>{s.name}</b><br /><small>{s.cat}</small></div>
        </div>); })}</div>
    </section>

    <section id="projects" className="sec">
      <Title tag="My work" a="Featured" b="Projects" />
      <div className="tabs">{stacks.map(s => <button key={s} className={filter === s ? "act" : ""} onClick={() => setFilter(s)}>{s}</button>)}</div>
      <div className="grid">{projects.filter(x => filter === "All" || x.stack.includes(filter)).map(x => (
        <article className="glass proj" key={x.id}>
          <div className="shot" style={x.image ? { backgroundImage: `url("${x.image}")` } : {}}>{!x.image && x.title[0]}<span className="ptag top"><Icon n="layers" size={13} /> {x.category}</span>{x.featured && <span className="ptag feat">Featured</span>}</div>
          <div className="pb"><h3>{x.title}</h3><p className="mute">{x.summary}</p>
            <ul className="chips">{x.stack.map(s => <li key={s}>{s}</li>)}</ul>
            <div className="between foot">{x.repo ? <a className="codelink" href={x.repo}><Icon n="github" size={16} /> Code</a> : <span />}<a className="btn grad-btn sm" href={x.demo} target="_blank" rel="noopener noreferrer">Live demo</a></div></div></article>))}</div>
    </section>

    <section id="services" className="sec">
      <Title tag="What I offer" a="Services &" b="Solutions" />
      <div className="grid">{(p.services || []).map((x, i) => { const c = COLORS[i % COLORS.length]; return (
        <div className="glass svc" key={x.title} style={{ "--c1": c[0], "--c2": c[1] }}>
          <i className="ico big-ico"><Icon n={["layers", "code", "briefcase", "folder", "spark", "award"][i % 6]} size={20} /></i>
          <h3>{x.title}</h3><p className="mute">{x.desc}</p>
          <ul className="pts">{x.points.map(t => <li key={t}>{t}</li>)}</ul><a href="#contact" className="more">Discuss project <Icon n="arrow" size={14} /></a></div>); })}</div>
    </section>

    <section id="education" className="sec">
      <Title tag="My journey" a={exp.length ? "Work" : "Education &"} b={exp.length ? "Experience" : "Journey"} />
      {exp.length > 0 && <div className="timeline">{exp.map(e => (
        <div className="glass item" key={e.title}><i className="node"><Icon n="briefcase" size={14} /></i><span className="pill">{e.period}</span><h3>{e.title}</h3><p className="mute">{e.org}</p>
          <ul className="pts">{e.points.map(t => <li key={t}>{t}</li>)}</ul>
          <ul className="chips"><li>{e.type}</li>{e.tech.map(t => <li key={t}>{t}</li>)}</ul></div>))}</div>}
      {exp.length > 0 && <h3 className="sub">Education</h3>}
      <div className="timeline">{p.education.map(e => (
        <div className="glass item" key={e.title}><i className="node"><Icon n="cap" size={14} /></i><span className={"pill " + e.status.toLowerCase()}>{e.status}</span><h3>{e.title}</h3><p className="mute">{e.place}</p></div>))}</div>
    </section>

    {(p.certs || []).length > 0 && (<section id="certs" className="sec">
      <Title tag="Recognition & honors" a="Achievements &" b="Certifications" />
      <div className="grid">{p.certs.map(c => (
        <div className="glass cert" key={c.title}><div className="between"><i className="ico big-ico" style={{ "--c1": "#F59E0B", "--c2": "#EAB308" }}><Icon n="award" size={20} /></i><span className="pill">{c.year}</span></div><h3>{c.title}</h3><p className="mute">{c.issuer}</p><p>{c.desc}</p>
          <ul className="chips">{c.tags.map(t => <li key={t}>{t}</li>)}</ul><a href={c.link} className="more">View certificate <Icon n="arrow" size={14} /></a></div>))}</div>
    </section>)}

    <section id="contact" className="sec">
      <Title tag="Get in touch" a="Let's work" b="together" />
      <div className="two big top">
        <div className="glass contact-info"><h3>Have a project in mind?</h3><p className="mute">I'm open to internships, freelance work and project partnerships. Feel free to reach out anytime.</p>
          <a className="info" href={`mailto:${p.email}`}><i className="ico" style={{ "--c1": "#FF5FA2", "--c2": "#F43F5E" }}><Icon n="mail" size={18} /></i><span><small>Email address</small><b>{p.email}</b></span></a>
          <div className="info"><i className="ico" style={{ "--c1": "#8B5CF6", "--c2": "#A78BFA" }}><Icon n="pin" size={18} /></i><span><small>Location</small><b>{p.location}</b></span></div>
          {p.phone && <a className="info" href={p.links.whatsapp || `tel:${p.phone}`}><i className="ico" style={{ "--c1": "#10B981", "--c2": "#22D3EE" }}><Icon n="whatsapp" size={18} /></i><span><small>WhatsApp / phone</small><b>{p.phone}</b></span></a>}
          {socials.length > 0 && <><small className="soc-h">Connect on socials</small><div className="row circles">{socials.map(k => <a key={k} href={p.links[k]} aria-label={k} target="_blank" rel="noopener noreferrer"><Icon n={socialIcon[k]} size={18} /></a>)}</div></>}
        </div>
        <Contact email={p.email} />
      </div>
      <p className="note"><Icon n="spark" size={14} /> Typically responds within 24 hours</p>
    </section>
    <footer>© {new Date().getFullYear()} {p.name}</footer>
    <Chat />
  </>);
}
