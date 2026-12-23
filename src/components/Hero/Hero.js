import { about, contact, links } from '../../portfolio'
import RaftCluster from '../RaftCluster/RaftCluster'
import './Hero.css'

const Hero = () => (
  <section className="hero">
    <div>
      <h1 className="hero__headline">{about.headline}</h1>
      <p>
        I&apos;m {about.name}, a computer science master&apos;s student at the
        University of Colorado Boulder. I&apos;ve implemented Raft in Go, built
        the pipeline behind a distributed video search service, and fine-tuned
        language models with LoRA. I like understanding how things work from the
        ground up.
      </p>
      <p>
        Away from code, I&apos;m usually playing chess on{' '}
        <a href="https://www.chess.com/" target="_blank" rel="noreferrer">
          Chess.com
        </a>
        .
      </p>
      <ul className="hero__links">
        {links.map(({ label, url }) => (
          <li key={label}>
            <a href={url} target="_blank" rel="noreferrer">
              {label}
            </a>
          </li>
        ))}
        <li>
          <a href={`mailto:${contact.email}`}>Email</a>
        </li>
      </ul>
    </div>
    <RaftCluster />
  </section>
)

export default Hero
