const groups: [string, string][] = [
  ["Languages", "C, Python, HTML, CSS, JavaScript"],
  ["Frameworks", "Next.js, React, NumPy, Pandas"],
  ["Database", "MySQL"],
  ["Tools", "Git, GitHub, VS Code"],
];

const projects = [
  {
    name: "Orchids Ginger Farm App",
    when: "Mar 2026 – Present",
    stack: "Next.js · React · Git",
    points: [
      "Building a web app with a senior developer; I code and style the key UI components.",
      "Ship features, fix bugs and keep the code to professional standards through daily review.",
      "Use Git to push my work, resolve merge conflicts and review changes.",
    ],
  },
  {
    name: "Heavy Metal Pollution Indices Analysis",
    when: "Sep – Oct 2024",
    stack: "Python · Pandas · Data visualisation",
    points: [
      "Analysed pollution indices for lead, cadmium, chromium and zinc.",
      "Compared concentrations using statistical and graphical methods, then visualised the results.",
      "Built in a 4-person hackathon team.",
    ],
  },
];

const edu = [
  {
    school: "Vasireddy Venkatadri Institute of Technology, Guntur",
    course: "B.Tech in Computer Science and Engineering",
    when: "Expected 2028",
    score: "CGPA 8.83 / 10",
  },
  {
    school: "Sri Chaitanya College",
    course: "Intermediate (MPC)",
    when: "2022 – 2024",
    score: "97%",
  },
];

const css = `
*{box-sizing:border-box}
body{margin:0;font-family:system-ui,-apple-system,"Segoe UI",sans-serif;background:#f6f7fb;color:#16181d}
.wrap{max-width:960px;margin:0 auto;padding:44px 32px 40px}
.hero{display:flex;gap:36px;align-items:center;flex-wrap:wrap;padding:44px 40px;border-radius:24px;background:linear-gradient(135deg,#312e81 0%,#4f46e5 52%,#7c3aed 100%);box-shadow:0 18px 40px rgba(49,46,129,.28);color:#fff}
.photo{width:168px;height:168px;border-radius:50%;background:url('/photo.jpg') center/cover no-repeat;border:5px solid rgba(255,255,255,.85)}
h1{font-size:44px;line-height:1.1;margin:0 0 10px;letter-spacing:-1px;color:#fff}
.role{margin:0 0 14px;color:#c7d2fe;font-weight:600;font-size:17px}
.intro{margin:0;line-height:1.65;color:#e0e7ff;font-size:17px;max-width:56ch}
.links{margin-top:22px;display:flex;gap:12px;flex-wrap:wrap}
.links a{font-size:15px;font-weight:600;color:#fff;text-decoration:none;border:1px solid rgba(255,255,255,.4);background:rgba(255,255,255,.14);padding:10px 18px;border-radius:999px}
h2{font-size:13px;text-transform:uppercase;letter-spacing:.14em;color:#4f46e5;margin:52px 0 18px}
.grid{display:grid;gap:18px;grid-template-columns:repeat(auto-fit,minmax(300px,1fr))}
.box{background:#fff;border:1px solid #e0e7ff;border-radius:18px;padding:24px 26px;box-shadow:0 6px 20px rgba(49,46,129,.07)}
.box h3{margin:0 0 4px;font-size:19px;line-height:1.3;color:#1e1b4b}
.meta{margin:0 0 12px;font-size:13px;color:#6b7280}
.box ul{margin:0;padding-left:18px;color:#4b5563;font-size:15px;line-height:1.6}
.box li{margin-bottom:6px}
.box li::marker{color:#7c3aed}
.row{display:flex;justify-content:space-between;gap:16px;padding:12px 0;border-bottom:1px solid #eef1f6;font-size:15px}
.row:last-child{border:0}
.row span:first-child{font-weight:600;min-width:120px;color:#312e81}
.row span:last-child{color:#4b5563}
footer{margin-top:56px;font-size:14px;color:#8b93a1;border-top:1px solid #e6e9ef;padding:24px 0 40px;display:flex;justify-content:space-between;flex-wrap:wrap}
@media(max-width:620px){h1{font-size:32px}.wrap{padding:20px 16px 24px}.hero{padding:28px 24px;border-radius:18px}.photo{width:120px;height:120px}}
`;
export default function Home() {
  return (
    <main className="wrap">
      <style>{css}</style>

      <section className="hero">
        <div className="photo" />
        <div>
          <h1>Pranathi Parvathaneni</h1>
          <p className="role">2nd year B.Tech CSE student · CGPA 8.83</p>
          <p className="intro">
            I build web apps with Next.js and like problems that need clean
            logic. Looking for a software internship where I can learn from a
            real team and ship things people use.
          </p>
          <div className="links">
            <a href="https://github.com/pranathi-parvathaneni">GitHub</a>
            <a href="mailto:pranathiparvathaneni@gmail.com">Email</a>
          </div>
        </div>
      </section>

      <h2>Skills</h2>
      <div className="box">
        {groups.map(([k, v]) => (
          <div className="row" key={k}>
            <span>{k}</span>
            <span>{v}</span>
          </div>
        ))}
      </div>

      <h2>Projects</h2>
      <div className="grid">
        {projects.map((p) => (
          <article className="box" key={p.name}>
            <h3>{p.name}</h3>
            <p className="meta">{p.when} · {p.stack}</p>
            <ul>
              {p.points.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </article>
        ))}
      </div>

      <h2>Education</h2>
      <div className="grid">
        {edu.map((e) => (
          <div className="box" key={e.school}>
            <h3>{e.course}</h3>
            <p className="meta">{e.school}</p>
            <p className="meta">{e.when} · {e.score}</p>
          </div>
        ))}
      </div>

      <h2>Activities</h2>
      <div className="box">
        <ul>
          <li>Contributing to open-source projects through GirlScript Summer of Code (GSSOC).</li>
          <li>Took part in coding competitions run by the ACM Student Chapter and IEEE.</li>
          <li>Microsoft certification in Generative AI, plus CodeChef and hackathon participation.</li>
        </ul>
      </div>

      <footer>
        <span>© 2026 Pranathi Parvathaneni</span>
        <span>Built with Next.js</span>
      </footer>
    </main>
  );
}