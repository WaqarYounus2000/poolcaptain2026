
"use client";

import { useState, useEffect } from "react";
import Link from "next/link";
import Image from "next/image";

import {
  FaBars,
  FaTimes,
  FaPhoneAlt,
} from "react-icons/fa";

import "../styles/Navbar.css";

const navigationLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Pool Services", href: "/pool-services" },
  { name: "Pool Products", href: "/pool-products" },
  { name: "Gallery", href: "/gallery" },
  { name: "Blogs", href: "/blogs" },
  { name: "Downloads", href: "/download" },
  { name: "Projects", href: "/projects" },
  { name: "Pool Calculator", href: "/pool-volume-calculator" },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);

  // Lock background scrolling while mobile menu is open
  useEffect(() => {
    const previousOverflow = document.body.style.overflow;

    if (menuOpen) {
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [menuOpen]);

  // Close menu using Escape key
  useEffect(() => {
    const handleEscape = (event) => {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    };

    window.addEventListener("keydown", handleEscape);

    return () => {
      window.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  return (
    <header className="navbar-wrapper">

      <nav className="navbar-container" aria-label="Main navigation">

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

        {/* DESKTOP AND MOBILE NAVIGATION */}
        <div
          id="main-navigation"
          className={`nav-menu ${menuOpen ? "active" : ""}`}
        >

          {/* MOBILE MENU HEADER */}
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
            {navigationLinks.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                onClick={closeMenu}
              >
                {item.name}
              </Link>
            ))}
          </div>

          {/* MOBILE CONTACT */}
          <div className="mobile-nav-contact">
            <span>NEED PROFESSIONAL POOL ASSISTANCE?</span>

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

          {/* MOBILE MENU TOGGLE */}
          <button
            type="button"
            className={`mobile-menu-btn ${menuOpen ? "menu-active" : ""}`}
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
