import { useState, useEffect } from "react";

const DashboardNavbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const handleResize = () => {
      setIsMobile(window.innerWidth <= 768);
      if (window.innerWidth > 768) setMenuOpen(false);
    };

    handleResize(); // set initially
    window.addEventListener("resize", handleResize);
    return () => window.removeEventListener("resize", handleResize);
  }, []);

  const links = [
    { key: "home", label: "Home", href: "#home" },
    { key: "about", label: "About Me", href: "#about" },
    { key: "education", label: "Education", href: "#education" },
    { key: "skills", label: "Skills", href: "#skills" },
    { key: "experience", label: "Experience", href: "#experience" },
    { key: "projects", label: "Projects", href: "#projects" },
    { key: "contact", label: "Contact", href: "#contact" },
  ];

  return (
    <nav className="sticky top-0 z-50 bg-white border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-5 h-16 flex items-center justify-between">
        
        {/* Logo */}
        <div className="text-xl font-bold text-blue-600 cursor-pointer">
          MyPortfolio
        </div>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-2">
          {links.map((link) => (
            <a
              key={link.key}
              href={link.href}
              onClick={() => setActive(link.key)}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all duration-200
                ${
                  active === link.key
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
            >
              {link.label}
            </a>
          ))}
        </div>

        {/* Hamburger */}
        <div
          className="md:hidden flex flex-col gap-1 cursor-pointer"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span className="w-6 h-0.5 bg-gray-800"></span>
          <span className="w-6 h-0.5 bg-gray-800"></span>
          <span className="w-6 h-0.5 bg-gray-800"></span>
        </div>
      </div>

      {/* Mobile Menu */}
      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-200 px-5 py-3 flex flex-col gap-2">
          {links.map((link) => (
            <a
              key={link.key}
              href={link.href}
              onClick={() => {
                setActive(link.key);
                setMenuOpen(false);
              }}
              className={`px-3 py-2 rounded-lg text-sm font-medium transition-all
                ${
                  active === link.key
                    ? "bg-blue-50 text-blue-600"
                    : "text-gray-700 hover:bg-gray-100"
                }`}
            >
              {link.label}
            </a>
          ))}
        </div>
      )}
    </nav>
  );
};

export default DashboardNavbar;