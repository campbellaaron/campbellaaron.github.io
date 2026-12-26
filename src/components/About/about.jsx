const skills = [
  ["Web development", "WordPress, Python, PHP, React, Next.js, Vite, ASP.NET Core"],
  ["Game development", "Unity, C#, Unreal Engine, HTML / WebGL"],
  ["Digital marketing", "SEO, content strategy, GA4, email marketing, A/B testing"],
];

export default function About() {
  return (
    <section id="about" className="about" aria-labelledby="about-heading">
      <div className="shell about__layout">
        <div>
          <h2 id="about-heading">About me</h2>
          <p>
            I’m Aaron, a developer, dad, and founder of Lickbeans Interactive. I have 4+ years of professional web development experience spanning custom WordPress sites, publishing automation, and full-stack web apps. I also create narrative games. I’m also pursuing a computer science degree part-time at University of Maryland Global Campus.
          </p>
          <div className="about__links">
            <a className="text-link" href="https://www.udacity.com/certificate/e/3193300e-3616-11f0-9c11-1706641a50d9">Udacity certificate <span className="arrow-up-right" aria-hidden="true" /></a>
            <a className="text-link" href="https://www.artstation.com/lickbeans">ArtStation <span className="arrow-up-right" aria-hidden="true" /></a>
          </div>
        </div>
        <dl className="skills">
          {skills.map(([name, description]) => (
            <div key={name}>
              <dt>{name}</dt>
              <dd>{description}</dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
