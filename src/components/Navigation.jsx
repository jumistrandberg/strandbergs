import { useState, useEffect } from "react";
import "../styles/navigation.css";

const links = [
  { to: "#home", label: "Hem" },
  { to: "#about", label: "Om" },
  { to: "#services", label: "Tjänster" },
  { to: "#career", label: "Karriär" },
  { to: "#contact", label: "Kontakt" },
];

const Navigation = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [showNav, setShowNav] = useState(false);
  const [activeSection, setActiveSection] = useState("home");

  const closeMenu = () => {
    setIsOpen(false);
  };

  const goHome = (e) => {
    e.preventDefault();
    closeMenu();
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  // Show background/navigation styling after scrolling
  useEffect(() => {
    const handleScroll = () => {
      setShowNav(window.scrollY > 10);
    };

    window.addEventListener("scroll", handleScroll);

    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  // Detect which section is currently visible
  useEffect(() => {
    // Only the sections that have a nav link (inner sections like
    // #contact-end must not steal the highlight).
    const sections = links
      .map(({ to }) => document.getElementById(to.substring(1)))
      .filter(Boolean);

    // A thin band across the middle of the viewport: tall sections
    // (like Kontakt) can never reach a 30% visibility threshold.
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-45% 0px -50% 0px",
        threshold: 0,
      },
    );

    sections.forEach((section) => {
      observer.observe(section);
    });

    return () => {
      observer.disconnect();
    };
  }, []);

  return (
    <nav
      className={`nav ${showNav ? "show" : ""} ${
        isOpen ? "menu-open" : ""
      }`}
    >
      <div className="nav-container">
        <h1>
          <a href="#home" className="nav-brand" onClick={goHome}>
            Strandbergs
          </a>
        </h1>

        <button
          className={`nav-toggle ${isOpen ? "is-active" : ""}`}
          onClick={() => setIsOpen((prev) => !prev)}
          aria-label="Toggle navigation menu"
          aria-expanded={isOpen}
        >
          <span className="nav-toggle-bar" />
          <span className="nav-toggle-bar" />
          <span className="nav-toggle-bar" />
        </button>

        <ul className={`nav-links ${isOpen ? "is-open" : ""}`}>
          {links.map(({ to, label }) => {
            const sectionId = to.substring(1);

            return (
              <li key={to}>
                <a
                  href={to}
                  onClick={closeMenu}
                  className={
                    activeSection === sectionId ? "active" : ""
                  }
                >
                  {label}
                </a>
              </li>
            );
          })}
        </ul>
      </div>
    </nav>
  );
};

export default Navigation;