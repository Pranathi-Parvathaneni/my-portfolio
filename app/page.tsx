const skills = ["C", "Python", "JavaScript", "Next.js", "MySQL", "Git","html","css","github","Java"];

const projects = [
  {
    name: "Orchids Ginger Farm App",
    desc: "A web app for a ginger farm, built with Next.js.",
    stack: "Next.js · React",
  },
  {
    name: "Heavy Metal Pollution Indices Analysis",
    desc: "Python analysis of heavy metal pollution indices.",
    stack: "Python · Data analysis",
  },
];

const css = `
*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:#f6f7fb;color:#16181d}
.wrap{max-width:820px;margin:0 auto;padding:56px 24px 72px}
.hero{display:flex;gap:26px;align-items:center;flex-wrap:wrap}
.photo{width:128px;height:128px;border-radius:50%;background:#dbe3f4 center/cover no-repeat;border:4px solid #fff;box-shadow:0 8px 22px rgba(16,24,40,.14)}
h1{font-size:33px;margin:0 0 6px;letter-spacing:-.5px}
.role{margin:0 0 10px;color:#4b5563;font-weight:600}
.intro{margin:0;line-height:1.6;color:#3f4652;max-width:52ch}
.links{margin-top:16px;display:flex;gap:10px;flex-wrap:wrap}
.links a{font-size:14px;font-weight:600;color:#1d4ed8;text-decoration:none;border:1px solid #d5dbe6;background:#fff;padding:8px 14px;border-radius:999px}
.links a:hover{background:#eef2ff}
h2{font-size:12px;text-transform:uppercase;letter-spacing:.12em;color:#6b7280;margin:52px 0 14px}
.chips{display:flex;flex-wrap:wrap;gap:8px;padding:0;margin:0;list-style:none}
.chips li{background:#fff;border:1px solid #e3e7ee;padding:7px 13px;border-radius:8px;font-size:14px}
.cards{display:grid;gap:16px;grid-template-columns:repeat(auto-fit,minmax(250px,1fr))}
.card{background:#fff;border:1px solid #e6e9ef;border-radius:14px;padding:20px;box-shadow:0 2px 10px rgba(16,24,40,.05)}
.card h3{margin:0 0 8px;font-size:17px}
.card p{margin:0 0 14px;color:#4b5563;font-size:14px;line-height:1.55}
.stack{font-size:12px;font-weight:600;color:#1d4ed8}
footer{margin-top:52px;font-size:13px;color:#8b93a1;border-top:1px solid #e6e9ef;padding-top:18px}
@media(max-width:560px){h1{font-size:27px}.wrap{padding-top:36px}}
`;

export default function Home() {
  return (
    <main className="wrap">
      <style>{css}</style>

      <section className="hero">
        <div className="photo" />
        <div>
          <h1>Pranathi Parvathaneni</h1>
          <p className="role">2nd year B.Tech CSE · 8.83 CGPA</p>
          <p className="intro">
            I build web apps with Next.js and enjoy problems that need clean
            logic. Looking for a CSE internship where I can learn from a real team.
          </p>
          <div className="links">
            <a href="https://github.com/nasa-india">GitHub</a>
            <a href="mailto:your.email@gmail.com">Email</a>
          </div>
        </div>
      </section>

      <h2>Skills</h2>
      <ul className="chips">
        {skills.map((s) => (
          <li key={s}>{s}</li>
        ))}
      </ul>

      <h2>Projects</h2>
      <div className="cards">
        {projects.map((p) => (
          <article className="card" key={p.name}>
            <h3>{p.name}</h3>
            <p>{p.desc}</p>
            <span className="stack">{p.stack}</span>
          </article>
        ))}
      </div>

      <footer>© 2026 Pranathi Parvathaneni</footer>
    </main>
  );
}