import { about, contact, links } from '../../portfolio'
import RaftCluster from '../RaftCluster/RaftCluster'
import './Hero.css'

const Hero = () => (
  <section className="hero">
    <div>
      <h1 className="hero__headline">{about.headline}</h1>
      <p>
        I&apos;m {about.name}, a computer science master&apos;s student at the
        University of Colorado Boulder. I like getting into the details of how
        things work. Some of it comes from reading, and the rest from building
        something and seeing where it breaks. Right now I&apos;m spending that
        time on distributed systems, machine learning and AI engineering.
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
