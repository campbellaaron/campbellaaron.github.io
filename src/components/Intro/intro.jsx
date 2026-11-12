import { featuredProject } from "../Portfolio/projects";

export default function Intro() {
  return (
    <section id="intro" className="shell intro" aria-labelledby="intro-heading">
      <div className="intro__copy">
        <p className="eyebrow intro__role">Aaron Campbell <span aria-hidden="true">/</span> Developer</p>
        <h1 id="intro-heading">I build for the web <em>and make games.</em></h1>
        <p className="intro__description">
          I’m a full-stack developer and indie game creator working across WordPress, React, .NET, and Unity.
        </p>
        <div className="intro__actions">
          <a className="button button--primary" href="#portfolio">Explore my work <span aria-hidden="true">↓</span></a>
          <a className="text-link" href="https://github.com/campbellaaron">GitHub <span className="arrow-up-right" aria-hidden="true" /></a>
        </div>
      </div>
      <figure className="feature">
        <img src={featuredProject.image} alt="The Wake Event title over a dark stasis chamber" fetchPriority="high" />
        <figcaption>
          <p className="eyebrow">Featured game · Unity</p>
          <a className="feature__link" href={featuredProject.href}>
            The Wake Event <span className="feature__icon" aria-hidden="true"><span className="arrow-up-right" /></span>
          </a>
        </figcaption>
      </figure>
    </section>
  );
}
