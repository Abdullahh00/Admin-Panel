import React from "react";
import { useLocation, NavLink } from "react-router-dom";
import { Nav } from "react-bootstrap";
import logo from './man.png';

function Sidebar({ color, image, routes }) {
  const location = useLocation();
  
  const activeRoute = (routeName) => {
    return location.pathname.indexOf(routeName) > -1 ? "active" : "";
  };
  
  // Filter for specific routes
  const filteredRoutes = routes.filter(route => {
    return ["Dashboard", "Users List", "Services", "Product List","Bookings"].includes(route.name);
  });

  return (
    <div className="sidebar" data-image={image} data-color={color}>
      <div className="sidebar-background" style={{backgroundImage: "url(" + image + ")"}} />
      <div className="sidebar-wrapper">
        <div className="logo d-flex align-items-center justify-content-start">
          <a href="https://www.creative-tim.com?ref=lbd-sidebar" className="simple-text logo-mini mx-1">
            <div className="logo-img">
              <img src={logo} alt="..." />
            </div>
          </a>
          <a className="simple-text">HazirJanab</a>
        </div>
        <Nav>
          {filteredRoutes.map((prop, key) => {
            return (
              <li className={activeRoute(prop.layout + prop.path) ? "active" : ""} key={key}>
                <NavLink to={prop.layout + prop.path} className="nav-link" activeClassName="active">
                  <i className={prop.icon} />
                  <p>{prop.name}</p>
                </NavLink>
              </li>
            );
          })}
        </Nav>
      </div>
    </div>
  );
}

export default Sidebar;
