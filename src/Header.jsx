import { useState } from "react";

const links = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Header() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeLink, setActiveLink] = useState("#home");

  const getLinkClass = (href) =>
    `rounded-lg px-4 py-2 font-medium transition-colors duration-200 ${
      activeLink === href
        ? "bg-blue-600 text-white shadow-sm"
        : "text-gray-800 hover:bg-blue-50 hover:text-blue-600"
    }`;

  return (
    <header className="sticky top-0 z-50 bg-gray-400 shadow-sm">
      <nav className="mx-auto flex max-w-7xl items-center justify-between px-4 py-4 sm:px-6">
        <a
          href="#home"
          className="text-4xl font-bold sm:text-5xl"
          aria-label="Bilal - Home"
          onClick={() => {
            setActiveLink("#home");
            setMenuOpen(false);
          }}
        >
          <span className="text-blue-600">B</span>
          <span className="text-black">ilal</span>
        </a>

        <div className="hidden items-center gap-8 md:flex">
          {links.map(({ label, href }) => (
            <a
              key={label}
              href={href}
              className={getLinkClass(href)}
              aria-current={activeLink === href ? "page" : undefined}
              onClick={() => setActiveLink(href)}
            >
              {label}
            </a>
          ))}
        </div>

        <button
          type="button"
          className="text-2xl text-gray-800 hover:text-blue-600 md:hidden"
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="mobile-menu"
          onClick={() => setMenuOpen((open) => !open)}
        >
          {menuOpen ? "✕" : "☰"}
        </button>
      </nav>

      {menuOpen && (
        <div
          id="mobile-menu"
          className="border-t border-gray-100 px-6 pb-4 md:hidden"
        >
          <div className="flex flex-col gap-4 pt-4">
            {links.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className={`block ${getLinkClass(href)}`}
                aria-current={activeLink === href ? "page" : undefined}
                onClick={() => {
                  setActiveLink(href);
                  setMenuOpen(false);
                }}
              >
                {label}
              </a>
            ))}
          </div>
        </div>
      )}
    </header>
  );
}
