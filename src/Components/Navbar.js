import { NavLink } from "react-router-dom";
import logo from "./img/kaviram-removebg-preview.png";
import "./Navbar.css";
import { useTranslation } from 'react-i18next';

export const Navbar = () => {
  const phoneNumber = "919159044371";
   const { t, i18n } = useTranslation();



  return (
    <nav className="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm animated-navbar">
      <div className="container">
        <NavLink className="navbar-brand d-flex align-items-center" to="/">
          <img
            src={logo}
            alt="Kaviram Logo"
            className="me-2"
            style={{ height: '80px', width: 'auto', objectFit: 'contain' }}
          />
        </NavLink>

        <button
          className="navbar-toggler"
          type="button"
          data-bs-toggle="collapse"
          data-bs-target="#navbarNav"
        >
          <span className="navbar-toggler-icon" />
        </button>

        <div className="collapse navbar-collapse justify-content-end" id="navbarNav">
          <ul className="navbar-nav text-start align-items-lg-center">
            <li className="nav-item">
              <NavLink to="/" className="nav-link">{t('home')}</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/about" className="nav-link">{t('about')}</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/services" className="nav-link">{t('services')}</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/gallery" className="nav-link">{t('gallery')}</NavLink>
            </li>
            <li className="nav-item">
              <NavLink to="/contact" className="nav-link">{t('contact')}</NavLink>
            </li>

            {/* Call Button */}
            <li className="nav-item mt-2 mt-lg-0 ms-lg-3">
              <a
                href={`tel:${phoneNumber}`}
                className="btn btn-success px-3"
              >
                {t('callNow')}
              </a>
            </li>

            
          </ul>
        </div>
      </div>
    </nav>
  );
};
