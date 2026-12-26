const employment = [
  {
    employer: "George Mason University",
    role: "WordPress Developer (Part-time, Temporary)",
    dates: "December 2026–Present",
    description: "Support the Injury Analytics Lab website rebuild and maintenance with Elementor, responsive design, accessibility, and research content presentation.",
  },
  {
    employer: "WorldTech IT",
    role: "WordPress Intern",
    dates: "May 2026–Present",
    description: "Developed the WordPress publishing pipeline for approximately 590 pages, generated 150+ pricing pages, and owned Cloud.Red development through launch. Collaborated with leadership, marketing, and sales on delivery priorities.",
  },
  {
    employer: "UK King’s Daughters",
    role: "IT Intern",
    dates: "January–July 2026",
    description: "Supported users with hardware and software issues and assisted with system maintenance and internal tools in a healthcare IT environment.",
  },
  {
    employer: "California Closets",
    role: "WordPress Content Administrator (Contract)",
    dates: "February–September 2025",
    description: "Supported a WordPress site launch through content administration, on-page SEO, metadata, and implementation of design requirements.",
  },
  {
    employer: "PETA",
    role: "Junior WordPress Developer",
    dates: "July 2022–June 2024",
    description: "Developed multilingual WordPress websites with PHP, JavaScript, and custom Gutenberg/ACF blocks. Supported accessible releases through staging tests, pull request review, and post-deployment verification.",
  },
  {
    employer: "Bulldog Creative Services",
    role: "Web Developer",
    dates: "August 2021–July 2022",
    description: "Built and customized WordPress websites and themes, including Elementor projects, translating client requirements into responsive pages and features.",
  },
];

export default function Experience() {
  return (
    <section className="shell work" aria-labelledby="experience-heading">
      <div className="section-heading">
        <h2 id="experience-heading">Experience</h2>
        <p>4+ years of professional web development experience.</p>
      </div>
      <dl className="skills employment">
        {employment.map((entry) => (
          <div key={entry.employer}>
            <dt>{entry.employer} — {entry.role}</dt>
            <dd>{entry.dates}</dd>
            <dd>{entry.description}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}
