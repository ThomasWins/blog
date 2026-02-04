import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white py-3 custom-navbar">
      <div className="container px-5">
        <Link className="navbar-brand" to="/">
          <span className="fw-bolder text-primary brand-font">ThomasWins</span>
        </Link>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarSupportedContent"
          aria-controls="navbarSupportedContent"
          aria-expanded="false"
          aria-label="Toggle navigation"
        >
          <span className="navbar-toggler-icon"></span>
        </button>
        <div className="collapse navbar-collapse" id="navbarSupportedContent">
          <ul className="navbar-nav ms-auto mb-2 mb-lg-0 small fw-bolder">
            <li className="nav-item">
              <Link className="nav-link" to="/">
                Home
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/photos">
                Photography
              </Link>
            </li>
            <li className="nav-item">
              <Link className="nav-link" to="/recent">
                Recent
              </Link>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="https://thomaswins.com">
                Portfolio
              </a>
            </li>
            <li className="nav-item">
              <a className="nav-link" href="https://github.com/thomaswins/blog" target="_blank" rel="noreferrer">
                Code
              </a>
            </li>
          </ul>
        </div>
      </div>
    </nav>
  );
}

export default Navbar;
