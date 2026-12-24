/* eslint-disable @next/next/no-img-element */
import { aboutStories, education, experiences, navItems, projects, sitePath } from "./site-data";

const external = { target: "_blank", rel: "noreferrer" };

export default function Home() {
  return (
    <div className="page" id="top">
      <nav className="site-nav" aria-label="Main navigation">
        {navItems.map((item) => <a href={item.href} key={item.label}>{item.label}</a>)}
      </nav>

      <main>
        <header className="intro">
          <div>
            <h1>Supreeth Chittaluri</h1>
            <p>
              I’m a junior studying computer science at the University of Michigan. I work on backend systems and applied AI, with a strong interest in product design.
            </p>
            <div className="links">
              <a href="mailto:supreetc@umich.edu">Email</a>
              <a href="https://github.com/supreethch" {...external}>GitHub</a>
              <a href="https://www.linkedin.com/in/supreeth-chittaluri" {...external}>LinkedIn</a>
            </div>
          </div>
          <img src={sitePath("/about/headshot.webp")} alt="Supreeth Chittaluri" width="896" height="918" />
        </header>

        <section id="work" aria-labelledby="work-heading">
          <h2 id="work-heading">Work</h2>
          {experiences.map((job) => (
            <article className="entry" key={job.company}>
              <div className="entry-top">
                <h3>{job.company}</h3>
                {job.period ? <span className="meta">{job.period}</span> : null}
              </div>
              <p className="role">{job.role}</p>
              <p>{job.summary}</p>
            </article>
          ))}
        </section>

        <section id="projects" aria-labelledby="projects-heading">
          <h2 id="projects-heading">Projects</h2>
          {projects.map((project) => (
            <article className="entry" key={project.title}>
              <div className="entry-top">
                <h3>{project.title}</h3>
                <div className="project-links meta">
                  {project.live ? <a href={project.live} aria-label={`${project.title} live demo`} {...external}>Live demo</a> : null}
                  {project.github ? <a href={project.github} aria-label={`${project.title} on GitHub`} {...external}>GitHub</a> : null}
                  {project.status ? <span>{project.status}</span> : null}
                </div>
              </div>
              <div className="entry-top project-detail">
                <p>{project.summary}</p>
                <p className="meta">{project.stack}</p>
              </div>
            </article>
          ))}
        </section>

        <section id="education" aria-labelledby="education-heading">
          <h2 id="education-heading">Education</h2>
          <article className="entry">
            <div className="entry-top">
              <h3>University of Michigan</h3>
              <span className="meta">Junior</span>
            </div>
            <p className="role">B.S.E. in Computer Science</p>
            <ul className="courses">
              {education.map((course) => <li key={course.code}><span>{course.code}</span>{course.title}</li>)}
            </ul>
          </article>
        </section>

        <section className="photos-section" id="life" aria-labelledby="life-heading">
          <h2 id="life-heading">Life outside software</h2>
          <div className="about-collage">
            {aboutStories.map((story) => (
              <figure className="about-story" key={story.id}>
                <div className="about-photos">
                  {story.files.map((file, index) => (
                    <img className="about-photo" src={sitePath(`/about/${file}`)} alt={story.alts[index]} loading="lazy" key={file} />
                  ))}
                </div>
                <figcaption>{story.caption}</figcaption>
              </figure>
            ))}
          </div>
        </section>
      </main>

      <footer>
        <a href="mailto:supreetc@umich.edu">supreetc@umich.edu</a>
      </footer>
    </div>
  );
}
