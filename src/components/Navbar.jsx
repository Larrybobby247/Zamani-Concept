import { useState, useEffect } from "react";
import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import { faBars, faTimes, faShoppingBag } from "@fortawesome/free-solid-svg-icons";
import { BrandIdentity } from "../data/data";

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 40);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  const links = ["Home", "Products", "Why Us", "Testimonials", "Contact"];

  return (
    <nav
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? "bg-[#0d0a05]/95 backdrop-blur-md shadow-lg shadow-black/40 py-3"
          : "bg-transparent py-5"
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 flex items-center justify-between">
        {/* Logo */}
        <a href="#home" className="flex items-center gap-3 group">
          <div className="w-9 h-9 rounded-full border-2 border-[#C5A059] flex items-center justify-center">
            <span className="text-[#C5A059] font-black text-sm tracking-widest">Z</span>
          </div>
          <span className="text-white font-light tracking-[0.3em] text-sm uppercase">
            {BrandIdentity.name}
          </span>
        </a>

        {/* Desktop Links */}
        <ul className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase().replace(" ", "-")}`}
                className="text-[#c8b89a] text-xs tracking-widest uppercase hover:text-[#C5A059] transition-colors duration-300 relative group"
              >
                {link}
                <span className="absolute -bottom-1 left-0 w-0 h-px bg-[#C5A059] group-hover:w-full transition-all duration-300" />
              </a>
            </li>
          ))}
        </ul>

        {/* CTA + Mobile Toggle */}
        <div className="flex items-center gap-4">
          <a
            href="#contact"
            className="hidden md:flex items-center gap-2 bg-[#C5A059] hover:bg-[#b08d42] text-[#0d0a05] text-xs font-bold tracking-widest uppercase px-5 py-2.5 transition-all duration-300"
          >
            <FontAwesomeIcon icon={faShoppingBag} className="text-xs" />
            Shop Now
          </a>
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            className="md:hidden text-[#C5A059] text-xl"
          >
            <FontAwesomeIcon icon={menuOpen ? faTimes : faBars} />
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      <div
        className={`md:hidden overflow-hidden transition-all duration-500 ${
          menuOpen ? "max-h-96 opacity-100" : "max-h-0 opacity-0"
        } bg-[#0d0a05]/98 backdrop-blur-md border-t border-[#C5A059]/20`}
      >
        <ul className="flex flex-col px-6 py-4 gap-4">
          {links.map((link) => (
            <li key={link}>
              <a
                href={`#${link.toLowerCase().replace(" ", "-")}`}
                onClick={() => setMenuOpen(false)}
                className="text-[#c8b89a] text-xs tracking-widest uppercase hover:text-[#C5A059] transition-colors block py-1"
              >
                {link}
              </a>
            </li>
          ))}
          <li>
            <a
              href="#contact"
              onClick={() => setMenuOpen(false)}
              className="mt-2 inline-block bg-[#C5A059] text-[#0d0a05] text-xs font-bold tracking-widest uppercase px-5 py-2.5"
            >
              Shop Now
            </a>
          </li>
        </ul>
      </div>
    </nav>
  );
}
