import { Link, NavLink } from "react-router-dom"
import mark from "../assets/lawler-mark.png"

function Header() {
  return (
    <header className="header">
      <div className="container header-inner">
        <Link to="/" className="brand">
          <img className="brand-mark" src={mark} alt="" />
          <span>
            Lawler Innovations
            <small>Software · Aviation</small>
          </span>
        </Link>
        <nav className="nav">
          <NavLink to="/software" className="nav-link">
            Software
          </NavLink>
          <NavLink to="/aviation" className="nav-link">
            Aviation
          </NavLink>
          <NavLink to="/about" className="nav-link">
            About
          </NavLink>
        </nav>
      </div>
    </header>
  )
}

export default Header
