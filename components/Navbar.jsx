"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  FaBars,
  FaTimes,
  FaPhoneAlt,
  FaChevronDown,
  FaArrowRight,
} from "react-icons/fa";

import "../styles/Navbar.css";

// =====================================================
// NAVIGATION LINKS
// =====================================================

const navigationLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },

  {
    name: "Pool Services",
    href: "/pool-services",
    children: [
      {
        name: "Pool Construction",
        href: "/pool-services/pool-construction",
      },
      {
        name: "Pool Filtration",
        href: "/pool-services/filtration-systems",
      },
      {
        name: "Pool Repair",
        href: "/pool-services/pool-repair",
      },
      {
        name: "Pool Maintenance",
        href: "/pool-services/pool-maintenance",
      },
      {
        name: "Sauna & Steam Room",
        href: "/pool-services/sauna-steam-room-construction",
      },
    ],
  },

  {
    name: "Pool Products",
    href: "/pool-products",
    children: [
      {
        name: "Pool Pumps",
        href: "/pool-products/pool-pumps",
      },
      {
        name: "Pool Filters",
        href: "/pool-products/pool-filters",
      },
      {
        name: "Pool Heating Systems",
        href: "/pool-products/pool-heating-systems",
      },
      {
        name: "Pool Cleaning Accessories",
        href: "/pool-products/pool-cleaning-accessories",
      },
      {
        name: "Pool Chemicals",
        href: "/pool-products/pool-chemicals",
      },
      {
        name: "Pool Lights",
        href: "/pool-products/pool-lights",
      },
      {
        name: "Pool Fountains",
        href: "/pool-products/pool-fountains",
      },
      {
        name: "Pool Accessories",
        href: "/pool-products/pool-accessories",
      },
      {
        name: "Sauna & Steam Equipment",
        href: "/pool-products/sauna-steam-generators-accessories",
      },
      {
        name: "Cold Plunge",
        href: "/pool-products/cold-plunge",
      },
    ],
  },

  { name: "Gallery", href: "/gallery" },
  { name: "Blogs", href: "/blogs" },
  { name: "Downloads", href: "/download" },
  { name: "Projects", href: "/projects" },
  { name: "Pool Calculator", href: "/pool-volume-calculator" },
  { name: "Contact", href: "/contact" },
];

// =====================================================
// NAVBAR COMPONENT
// =====================================================

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeDropdown, setActiveDropdown] = useState(null);

  // =====================================================
  // LOCK BACKGROUND SCROLL
  // =====================================================

  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    document.body.style.overflow = menuOpen ? "hidden" : previousOverflow;

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  // =====================================================
  // CLOSE MENU WITH ESCAPE
  // =====================================================

  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
        setActiveDropdown(null);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  // =====================================================
  // CLOSE MENU
  // =====================================================

  const closeMenu = () => {
    setMenuOpen(false);
    setActiveDropdown(null);
  };

  // =====================================================
  // TOGGLE DROPDOWN
  // =====================================================

  const toggleDropdown = (name) => {
    setActiveDropdown((current) =>
      current === name ? null : name
    );
  };

  // =====================================================
  // RENDER
  // =====================================================

  return (
    <header className="navbar-wrapper">

      <nav
        className="navbar-container"
        aria-label="Main navigation"
      >

        {/* LOGO */}

        <Link
          href="/"
          className="logo-section"
          aria-label="Pool Captain Homepage"
          onClick={closeMenu}
        >
          <Image
            src="https://poolproducts.s3.ap-southeast-2.amazonaws.com/logo/logo.webp"
            alt="Pool Captain - Swimming Pool Construction and Equipment"
            fill
            priority
            unoptimized
            sizes="100px"
            className="logo-image"
          />
        </Link>

        {/* NAVIGATION MENU */}

        <div
          id="main-navigation"
          className={`nav-menu ${menuOpen ? "active" : ""}`}
        >

          {/* MOBILE HEADER */}

          <div className="mobile-nav-header">

            <span>MENU</span>

            <button
              type="button"
              className="mobile-close-btn"
              onClick={closeMenu}
              aria-label="Close navigation menu"
            >
              <FaTimes />
            </button>

          </div>

          {/* NAVIGATION LINKS */}

          <div className="nav-links">

            {navigationLinks.map((item) => {

              // DROPDOWN ITEMS

              if (item.children) {
                const isOpen = activeDropdown === item.name;

                return (
                  <div
                    key={item.href}
                    className={`nav-item nav-dropdown ${
                      isOpen ? "dropdown-open" : ""
                    }`}
                  >

                    {/* DROPDOWN HEADING */}

                    <div className="nav-dropdown-heading">

                      <Link
                        href={item.href}
                        className="nav-dropdown-main-link"
                        onClick={closeMenu}
                      >
                        {item.name}
                      </Link>

                      <button
                        type="button"
                        className="dropdown-toggle"
                        onClick={() => toggleDropdown(item.name)}
                        aria-label={`Toggle ${item.name} submenu`}
                        aria-expanded={isOpen}
                      >
                        <FaChevronDown />
                      </button>

                    </div>

                    {/* DROPDOWN PANEL */}

                    <div className="premium-dropdown">

                      <div className="dropdown-links">

                        {item.children.map((child, index) => (

                          <Link
                            key={child.href}
                            href={child.href}
                            className="dropdown-link"
                            onClick={closeMenu}
                          >

                            <span className="dropdown-link-number">
                              {String(index + 1).padStart(2, "0")}
                            </span>

                            <span className="dropdown-link-content">
                              <strong>{child.name}</strong>
                            </span>

                            <FaArrowRight className="dropdown-link-arrow" />

                          </Link>

                        ))}

                      </div>

                      {/* VIEW ALL */}

                      <Link
                        href={item.href}
                        className="dropdown-footer"
                        onClick={closeMenu}
                      >
                        Explore All {item.name}

                        <FaArrowRight />

                      </Link>

                    </div>

                  </div>
                );
              }

              // NORMAL NAVIGATION ITEMS

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={closeMenu}
                >
                  {item.name}
                </Link>
              );

            })}

          </div>

          {/* MOBILE CONTACT */}

          <div className="mobile-nav-contact">

            <span>
              NEED PROFESSIONAL POOL ASSISTANCE?
            </span>

            <a href="tel:+923008229745">
              <FaPhoneAlt />
              +92 300 8229745
            </a>

          </div>

        </div>

        {/* DARK BACKDROP */}

        {menuOpen && (
          <button
            type="button"
            className="nav-overlay"
            onClick={closeMenu}
            aria-label="Close navigation menu"
          />
        )}

        {/* RIGHT SIDE ACTIONS */}

        <div className="nav-right">

          {/* DESKTOP CALL BUTTON */}

          <a
            href="tel:+923008229745"
            className="quote-btn"
          >
            <FaPhoneAlt className="quote-icon" />

            <span>Call Now</span>

          </a>

          {/* MOBILE MENU BUTTON */}

          <button
            type="button"
            className={`mobile-menu-btn ${
              menuOpen ? "menu-active" : ""
            }`}
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? "Close menu" : "Open menu"}
            aria-expanded={menuOpen}
            aria-controls="main-navigation"
          >
            {menuOpen ? <FaTimes /> : <FaBars />}
          </button>

        </div>

      </nav>

    </header>
  );
}