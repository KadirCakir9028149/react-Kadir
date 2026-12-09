import { Link } from 'react-router'
import './Header.css'

const Header = () => {
  return (
    <header className="site-header">
      <Link className="site-header__brand" to="/">
        Boekenkast
      </Link>
      <nav className="site-header__nav" aria-label="Hoofdnavigatie">
        <Link to="/">Home</Link>
        <Link to="/contact">Contact</Link>
        <Link to="/about">Over ons</Link>
      </nav>
    </header>
  )
}

export default Header