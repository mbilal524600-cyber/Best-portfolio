const footerLinks = [
  { label: "Home", href: "#home" },
  { label: "About", href: "#about" },
  { label: "Skills", href: "#skills" },
  { label: "Contact", href: "#contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-gray-700 bg-black px-6 py-8 text-white">
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col items-center justify-between gap-6 lg:flex-row">
          <a
            href="#home"
            className="text-2xl font-bold"
            aria-label="Bilal Jamil - Home"
          >
            <span className="text-blue-500">Bilal</span>
            <span> Jamil</span>
          </a>

          <nav
            aria-label="Footer navigation"
            className="flex flex-wrap justify-center gap-x-6 gap-y-3"
          >
            {footerLinks.map(({ label, href }) => (
              <a
                key={label}
                href={href}
                className="text-sm text-gray-300 transition-colors hover:text-blue-500"
              >
                {label}
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-6 flex flex-col items-center justify-between gap-4 border-t border-gray-800 pt-6 text-sm text-gray-400 md:flex-row">
          <a
            href="tel:+923030962890"
            className="transition-colors hover:text-blue-500"
          >
            923030962890
          </a>
          <a
            href="mailto:mbilal524600@gmail.com"
            className="break-all text-center transition-colors hover:text-blue-500"
          >
            mbilal524600@gmail.com
          </a>
          <p className="text-center">
            © {new Date().getFullYear()} Bilal Jamil. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}
