import "./navbar.css";
import { logo } from "../../constants";
import { Link } from "react-router-dom";

const Navbar = () => {
  return (
    <div className="navbar-wrapper">
      <nav className="navbar sm:navbar-expand bg-1 fg-2 py-4 ">
        <div className="container-fluid">
          <Link to={"/"}>
            <img src={logo} alt="logo" className="logo-image" />
            <span>Feed Loop</span>
          </Link>
          <button
            className="btn-icon navbar-toggler"
            type="button"
            data-bs-toggle="drawer"
            data-bs-target="#navbarNav"
            aria-controls="navbarNav"
            aria-label="Toggle navigation"
          >
            <span className="navbar-toggler-icon" aria-hidden="true"></span>
          </button>
          <dialog className="drawer drawer-end" id="navbarNav" aria-labelledby="navbarNavLabel">
            <div className="drawer-header justify-content-between">
              <h5 className="drawer-title" id="navbarNavLabel">
                Menu
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
            </div>
            <div className="drawer-body sm:justify-content-end">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <a className="nav-link active" aria-current="page" href="#">
                    Home
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Features
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link" href="#">
                    Pricing
                  </a>
                </li>
                <li className="nav-item">
                  <a className="nav-link disabled" aria-disabled="true">
                    Disabled
                  </a>
                </li>
              </ul>
            </div>
          </dialog>
        </div>
      </nav>
    </div>
  );
};

export default Navbar;
