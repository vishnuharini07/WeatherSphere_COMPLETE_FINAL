import { NavLink } from "react-router-dom";

function Navbar() {
  return (
    <nav className="navbar">
      <div className="nav-brand">
        <div className="brand-mark">W</div>
        <div>
          <h2>WeatherSphere</h2>
          <span>Global Weather Intelligence</span>
        </div>
      </div>

      <div className="nav-links">
        <NavLink to="/" end>
          Home
        </NavLink>

        <NavLink to="/forecast">
          Forecast
        </NavLink>

        <NavLink to="/map">
          Map
        </NavLink>

        <NavLink to="/air-quality">
          Air Quality
        </NavLink>

        <NavLink to="/compare">
          Compare
        </NavLink>

        <NavLink to="/about">
          About
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;