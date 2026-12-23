import { Link } from 'react-router-dom'
import { about, contact } from '../../portfolio'
import './Header.css'

const Header = () => (
  <header className="header">
    <Link to="/" className="header__name">
      {about.name}
    </Link>
    <nav aria-label="Main">
      <Link to="/" state={{ scrollTo: 'projects' }}>
        Projects
      </Link>
      <Link to="/blogs">Writing</Link>
      <a href={`mailto:${contact.email}`}>Contact</a>
    </nav>
  </header>
)

export default Header
