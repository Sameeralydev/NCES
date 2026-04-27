import React, { useState, useEffect } from "react";
import { Link } from "react-router";
import "./Navbar.css";
import {
  MdKeyboardArrowDown,
  MdKeyboardArrowUp,
  MdArrowForward,
} from "react-icons/md";
import { IoReorderThreeOutline } from "react-icons/io5";
import navbarlinks from "../Data/navbar";

export const CustomNavbar = () => {
  const [openDropdown, setOpenDropdown] = useState(null);
  const [hideNav, setHideNav] = useState(false);

  useEffect(() => {
    let lastScrollY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      if (ticking) {
        return;
      }

      ticking = true;

      requestAnimationFrame(() => {
        const shouldHide = currentScrollY > lastScrollY && currentScrollY > 100;
        setHideNav((prev) => (prev === shouldHide ? prev : shouldHide));
        lastScrollY = currentScrollY;
        ticking = false;
      });
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <>
      <div className={`topbar ${hideNav ? "hide" : ""}`}>
        <div className="container d-flex justify-content-between align-items-center">
          <div className="topbar-left">
            info@nces.edu.pk &nbsp; | &nbsp; +92 349 8900099 &nbsp; | &nbsp; BYPASS HAJIRA CITY - AZAD JAMMU & KASHMIR, Pakistan
          </div>
          <div className="topbar-right">
            <a href="#" target="_blank" rel="noreferrer">Facebook</a>
            <a href="#" target="_blank" rel="noreferrer">Instagram</a>
            <a href="#" target="_blank" rel="noreferrer">Youtube</a>
          </div>
        </div>
      </div>

      <div className={`navbar_bg ${hideNav ? "hide" : ""}`}>
        <div className="container navbar_inner">
          <Link to="/">
            <img src="/NCESlogo.jpg" alt="Logo" className="navbar-logo" style={{ width: "60px", height: "60px" }} />
          </Link>

          <div className="d-none d-lg-flex gap-lg-3 align-items-center">
            {navbarlinks.map((link, index) => (
              <div
                key={index}
                className="position-relative"
                onMouseEnter={() => setOpenDropdown(index)}
                onMouseLeave={() => setOpenDropdown(null)}
              >
                <div className="navbar_link">
                  {link.menuItems ? (
                    <>
                      {link.label}
                      {openDropdown === index ? (
                        <MdKeyboardArrowUp className="navbar_icon" />
                      ) : (
                        <MdKeyboardArrowDown className="navbar_icon" />
                      )}
                    </>
                  ) : (
                    <Link className="lms_page" to={link.link}>
                      {link.label}
                    </Link>
                  )}
                </div>

                {openDropdown === index && link.menuItems && (
                  <div className="dropdown_menu">
                    {link.menuItems.map((item, i) => (
                      <Link to={item.link} className="dropdown_item" key={i}>
                        {item.label}
                      </Link>
                    ))}
                  </div>
                )}
              </div>
            ))}
          </div>

          <div className="d-flex align-items-center gap-2">
            <div className="d-none d-lg-block">
              <Link to="/admissionnow" style={{ textDecoration: "none" }}>
                <button className="navbar_btn" type="button">
                  Admission Now
                  <div className="navbar_circle">
                    <MdArrowForward className="navbar_circle_icon" />
                  </div>
                </button>
              </Link>
            </div>
            <div className="navbar_toggle d-lg-none">
              <IoReorderThreeOutline />
            </div>
          </div>
        </div>
      </div>
    </>
  );
};
