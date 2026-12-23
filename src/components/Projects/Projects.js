import { Link } from 'react-router-dom'
import { projects, smallerProjects } from '../../portfolio'
import './Projects.css'

const ProjectLink = ({ url, label, project }) => {
  const name = `${label}: ${project}`
  return url.startsWith('/') ? (
    <Link to={url} aria-label={name}>
      {label}
    </Link>
  ) : (
    <a href={url} target="_blank" rel="noreferrer" aria-label={name}>
      {label}
    </a>
  )
}

const Projects = () => (
  <section id="projects" className="section">
    <h2 className="section__title">Projects</h2>
    <div>
      {projects.map(({ name, description, stack, links }) => (
        <article key={name} className="project">
          <h3>{name}</h3>
          <p>{description}</p>
          <div className="project__meta">
            <span>{stack.join(', ')}</span>
            {links.map(({ label, url }) => (
              <ProjectLink key={url} url={url} label={label} project={name} />
            ))}
          </div>
        </article>
      ))}

      <h3 className="projects__smaller-title">Smaller things</h3>
      <ul className="projects__smaller">
        {smallerProjects.map(({ name, description, url }) => (
          <li key={name}>
            <a href={url} target="_blank" rel="noreferrer">
              {name}
            </a>
            <span>{description}</span>
          </li>
        ))}
      </ul>
    </div>
  </section>
)

export default Projects
