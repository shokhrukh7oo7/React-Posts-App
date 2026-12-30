import { useRef } from "react";
import { Link } from "react-router-dom";
import "./navbar.css";
import { logo } from "../../constants";

const Navbar = () => {
  const drawerRef = useRef(null);

  const closeDrawer = () => {
    const dialog = drawerRef.current; 
    if (!dialog) return;

    if (typeof dialog.close === "function" && dialog.open) {
      dialog.close();
    }

    dialog.removeAttribute("open");
    dialog.classList.remove("show", "open");
  };

  return (
    <div className="navbar-wrapper">
      <nav className="navbar sm:navbar-expand py-4">
        <div className="container-fluid">
          <Link to="/" onClick={closeDrawer} className="navbar-brand d-flex align-items-center gap-2">
            <img src={logo} alt="Feed Loop logo" className="logo-image" />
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

          <dialog ref={drawerRef} className="drawer drawer-end w-100" id="navbarNav" aria-labelledby="navbarNavLabel">
            <div className="drawer-header justify-content-between">
              <h5 className="drawer-title" id="navbarNavLabel">
                Menu
              </h5>
              <button type="button" className="btn-close" data-bs-dismiss="drawer" aria-label="Close"></button>
            </div>

            <div className="drawer-body sm:justify-content-end">
              <ul className="navbar-nav">
                <li className="nav-item">
                  <Link className="nav-link" to="/login" onClick={closeDrawer}>
                    Login
                  </Link>
                </li>
                <li className="nav-item">
                  <Link className="nav-link" to="/register" onClick={closeDrawer}>
                    Register
                  </Link>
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
