import { projects } from "../Portfolio/projects";

export default function Intro({ view }) {
  const featuredProject = projects.find((project) => project.id === view.featuredProjectId);
  return (
    <section id="intro" className={featuredProject ? "shell intro" : "shell intro intro--text-only"} aria-labelledby="intro-heading">
      <div className="intro__copy">
        <p className="eyebrow intro__role">Aaron Campbell <span aria-hidden="true">/</span> Developer</p>
        <h1 id="intro-heading">{view.headline} <em>{view.emphasis}</em></h1>
        <p className="intro__description">
          {view.intro}
        </p>
        <div className="intro__actions">
          <a className="button button--primary" href="#portfolio">Explore my work <span aria-hidden="true">↓</span></a>
          <a className="text-link" href="https://github.com/campbellaaron" target="_blank" rel="noopener noreferrer">GitHub <span className="arrow-up-right" aria-hidden="true" /></a>
        </div>
      </div>
      {featuredProject && (
        <figure className="feature">
          <img src={featuredProject.image} alt="" fetchPriority="high" />
          <figcaption>
            <p className="eyebrow">Featured project{featuredProject.stack && ` · ${featuredProject.stack}`}</p>
            <a className="feature__link" href={featuredProject.href} target="_blank" rel="noopener noreferrer">
              {featuredProject.title}
              <span className="feature__icon" aria-hidden="true"><span className="arrow-up-right" /></span>
            </a>
          </figcaption>
        </figure>
      )}
    </section>
  );
}
