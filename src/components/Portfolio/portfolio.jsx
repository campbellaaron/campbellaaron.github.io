import { useState } from "react";
import { projects } from "./projects";

const categories = [
  ["all", "All projects"],
  ["wordpress", "WordPress"],
  ["react", "React"],
  ["dotnet", ".NET"],
  ["gamedev", "Games"],
  ["marketing", "Marketing"],
  ["misc", "Miscellaneous"],
];
const categoryNames = Object.fromEntries(categories);

export default function Portfolio({ view }) {
  const [category, setCategory] = useState(view.categories ? "all" : "selected");
  const viewProjects = view.categories
    ? projects.filter((project) => view.categories.includes(project.category))
    : projects;
  const visibleProjects = viewProjects.filter((project) =>
    category === "all" || project.category === category || (category === "selected" && project.selected)
  );
  const filters = view.categories
    ? categories.filter(([value]) => value === "all" || view.categories.includes(value))
    : [["selected", "Selected"], ...categories];

  return (
    <section id="portfolio" className="shell work" aria-labelledby="work-heading">
      <div className="section-heading">
        <h2 id="work-heading">{view.galleryTitle}</h2>
        <p>{view.galleryDescription}</p>
      </div>
      {filters.length > 2 && (
        <div className="filters" role="group" aria-label="Filter projects">
          {filters.map(([value, label]) => (
            <button key={value} type="button" aria-pressed={category === value} onClick={() => setCategory(value)}>
              {label}
            </button>
          ))}
        </div>
      )}
      <p className="visually-hidden" role="status">{visibleProjects.length} projects shown</p>
      <div className="project-grid">
        {visibleProjects.map((project) => (
          <article key={project.id} className="project">
            <div className="project__media">
              <img src={project.image} alt="" loading="lazy" decoding="async" />
            </div>
            <div className="project__body">
              <p className="eyebrow">{project.stack || categoryNames[project.category]}</p>
              <h3>
                <a href={project.href} target="_blank" rel="noopener noreferrer">
                  {project.title} <span className="arrow-up-right" aria-hidden="true" />
                  <span className="visually-hidden"> (opens in a new tab)</span>
                </a>
              </h3>
              <p className="project__description">{project.description}</p>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
