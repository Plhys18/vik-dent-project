import { Link, useLocation } from 'react-router-dom'
import { useState } from 'react'

const Header = () => {
  const location = useLocation()
  const [isMenuOpen, setIsMenuOpen] = useState(false)

  const isActive = (path) => location.pathname === path

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen)
  }

  return (
    <header className="header">
      <div className="container">
        <Link to="/" className="logo">
          <h1>VIK-DENT</h1>
          <p>Stomatologická ordinace</p>
        </Link>

        <button
          className={`menu-toggle ${isMenuOpen ? 'active' : ''}`}
          onClick={toggleMenu}
          aria-label="Toggle menu"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={`nav ${isMenuOpen ? 'nav-open' : ''}`}>
          <Link
            to="/"
            className={isActive('/') ? 'active' : ''}
            onClick={() => setIsMenuOpen(false)}
          >
            Domů
          </Link>
          <Link
            to="/novinky"
            className={isActive('/novinky') ? 'active' : ''}
            onClick={() => setIsMenuOpen(false)}
          >
            Novinky
          </Link>
          <Link
            to="/o-nas"
            className={isActive('/o-nas') ? 'active' : ''}
            onClick={() => setIsMenuOpen(false)}
          >
            O nás
          </Link>
          <Link
            to="/personel"
            className={isActive('/personel') ? 'active' : ''}
            onClick={() => setIsMenuOpen(false)}
          >
            Personál
          </Link>
          <Link
            to="/vybaveni-ordinace"
            className={isActive('/vybaveni-ordinace') ? 'active' : ''}
            onClick={() => setIsMenuOpen(false)}
          >
            Vybavení ordinace
          </Link>
          <Link
            to="/dentalni-hygiena"
            className={isActive('/dentalni-hygiena') ? 'active' : ''}
            onClick={() => setIsMenuOpen(false)}
          >
            Dentální hygiena
          </Link>
          <Link
            to="/kontakt"
            className={isActive('/kontakt') ? 'active' : ''}
            onClick={() => setIsMenuOpen(false)}
          >
            Kontakt
          </Link>
        </nav>
      </div>
    </header>
  )
}

export default Header