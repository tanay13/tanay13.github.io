import { contact } from '../../portfolio'
import './Footer.css'

const Footer = () => (
  <footer className="footer">
    <p>
      The best way to reach me is{' '}
      <a href={`mailto:${contact.email}`}>{contact.email}</a>.
    </p>
  </footer>
)

export default Footer
