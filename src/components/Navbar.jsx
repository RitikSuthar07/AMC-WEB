import React, { useState, useEffect, useRef } from "react";
import { navData } from "../data/navData";

const ArrowIcon = () => (
  <svg width="25" height="25" viewBox="0 0 25 25" fill="none" xmlns="http://www.w3.org/2000/svg">
    <path d="M13.5677 1.04175L10.6021 3.98758L17.0354 10.4209H0V14.5792H17.0354L10.6021 21.0126L13.5677 23.9584L25 12.5001L13.5677 1.04175Z" fill="currentColor"/>
  </svg>
);

function DropdownLvl2({ items }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className={`dropdown-wrapper-lvl-2 w-dropdown${open ? " child-active" : ""}`}>
      <div
        className={`nav-link child dropdown-toggler w-dropdown-toggle${open ? " w--open" : ""}`}
        onClick={() => setOpen(!open)}
      >
        <div className="icon-dropdown w-embed"><ArrowIcon /></div>
        <div>{items.label}</div>
      </div>
      <nav className={`dropdown-lvl-2 w-dropdown-list${open ? " w--open" : ""}`}>
        {items.subDropdown.map((sub, i) => (
          <a key={i} href={sub.href} className="nav-link child w-dropdown-link">{sub.label}</a>
        ))}
      </nav>
    </div>
  );
}

function DropdownLvl1({ item }) {
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  useEffect(() => {
    const handleClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    document.addEventListener("mousedown", handleClick);
    return () => document.removeEventListener("mousedown", handleClick);
  }, []);

  return (
    <div ref={ref} className={`dropdown-wrapper-lvl-1 w-dropdown${open ? " active" : ""}`}>
      <div
        className={`nav-link dropdown-toggler w-dropdown-toggle${open ? " w--open" : ""}`}
        onClick={() => setOpen(!open)}
      >
        <div className="icon-dropdown-2 w-icon-dropdown-toggle"></div>
        <div>{item.label}</div>
      </div>
      <nav className={`dropdown-lvl-1 w-dropdown-list${open ? " w--open" : ""}`}>
        {item.dropdown.map((child, i) =>
          child.subDropdown ? (
            <DropdownLvl2 key={i} items={child} />
          ) : (
            <a key={i} href={child.href} className="nav-link child w-nav-link">{child.label}</a>
          )
        )}
      </nav>
    </div>
  );
}

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    if (menuOpen) {
      document.body.classList.add("overflow-lock");
    } else {
      document.body.classList.remove("overflow-lock");
    }
  }, [menuOpen]);

  const closeMenu = () => setMenuOpen(false);

  return (
    <div
      data-animation="default"
      data-collapse="all"
      data-duration="400"
      data-easing="ease"
      data-easing2="ease"
      role="banner"
      className="navbar-main w-nav"
    >
      <div className="navbar-container">
        {/* Shadow overlay to close menu */}
        <div id="navmenutogglerX" className="menu-toggler-shadow" onClick={closeMenu}></div>

        {/* Logo */}
        <a href="/" aria-current="page" className="brand w-nav-brand w--current">
          <img
            src={navData.logoBlue}
            loading="lazy"
            alt="AMC Blue Logo Icon"
            className="nav-logo-dark"
          />
          <img
            src={navData.logoWhite}
            loading="lazy"
            sizes="(max-width: 479px) 98vw, (max-width: 767px) 99vw, (max-width: 876px) 100vw, 876px"
            srcSet={`${navData.logoWhite} 876w`}
            alt="AMC White Logo"
            className="nav-logo-light"
          />
        </a>

        {/* Nav Menu */}
        <nav role="navigation" className={`nav-menu w-nav-menu${menuOpen ? " w--open" : ""}`}>
          <div className="nav-menu-inner">
            <div className="nav-links-container">
              <div className="nav-links-wrapper">
                {navData.links.map((link, i) =>
                  link.dropdown ? (
                    <DropdownLvl1 key={i} item={link} />
                  ) : (
                    <a key={i} href={link.href} className="nav-link w-nav-link">
                      {link.label}
                    </a>
                  )
                )}
              </div>

              {/* AMC photo */}
              <div className="nav-link-img-container">
                <img
                  src={navData.amcPhoto}
                  loading="lazy"
                  width="536"
                  sizes="100vw"
                  alt=""
                  className="amc-photo"
                />
              </div>
            </div>

            <div className="menu-divider"></div>

            {/* Bottom links in nav */}
            <div className="navbar-bottom-links">
              {navData.bottomLinks.map((bl, i) => (
                <a key={i} href={bl.href} className="navbar-footer-links w-inline-block">
                  {bl.icon && (
                    <img src={bl.icon} loading="lazy" alt="" className="navbar-footer-link-icon" />
                  )}
                  <div>{bl.label}</div>
                </a>
              ))}
            </div>
          </div>
        </nav>

        {/* Phone CTA */}
        <a href="tel:+919902044114" className="menu-button is--search w-inline-block">
          <div className="menu-icon w-embed">
            <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 28 28" fill="none">
              <path
                d="M23.3334 26.3912L19.2255 18.4637C19.2162 18.4683 16.9225 19.5953 16.8175 19.6432C14.2042 20.9102 8.88538 10.5198 11.4404 9.15017L13.8705 7.95317L9.79538 0L7.33838 1.21217C-1.06396 5.593 12.2769 31.5245 20.8717 27.5963C21.0129 27.5322 23.324 26.3958 23.3334 26.3912Z"
                fill="currentColor"
              />
            </svg>
          </div>
          <div className="text-block mobile-hidden">+91 9902044114</div>
        </a>

        {/* Hamburger */}
        <div
          id="navmenutoggler"
          className={`menu-button-main w-nav-button${menuOpen ? " w--open" : ""}`}
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <div className="menu-button-inner open">
            <img
              src="https://cdn.prod.website-files.com/60d4da451b637b31ff311705/60d7a94d3d931e21af93949b_menu-button.svg"
              loading="lazy"
              alt=""
              className="icon-img"
            />
            <div className="menu-button-text">Menu</div>
          </div>
          <div className="menu-button-inner close">
            <img
              src="https://cdn.prod.website-files.com/60d4da451b637b31ff311705/60d7ac0db4377bd7a75e8f08_close-menu.svg"
              loading="lazy"
              alt=""
              className="icon-img"
            />
            <div className="menu-button-text">Close</div>
          </div>
        </div>
      </div>
    </div>
  );
}
