import './Header.css'

const Header = () => {
  return (
    <header className="site-header">
      <a className="site-header__brand" href="#home">
        Boekenkast
      </a>
      <nav className="site-header__nav" aria-label="Hoofdnavigatie">
        <a href="#home">Home</a>
        <a href="#contact">Contact</a>
        <a href="#over-ons">Over ons</a>
      </nav>
    </header>
  )
}

export default Header;