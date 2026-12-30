"use client";

import { motion, useScroll } from "framer-motion";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Moon, Sun, X } from "lucide-react";
import { useTheme } from "@/contexts/ThemeContext";

const links = ["Home", "Projects", "About", "Skills", "Experience", "Services"];

export default function Navbar() {
  const { scrollYProgress } = useScroll();
  const { theme, toggle } = useTheme();
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState("home");

  useEffect(() => {
    const sections = document.querySelectorAll("main section[id]");
    function track() {
      let current = "home";
      for (const section of sections) {
        if (section.getBoundingClientRect().top <= 140) current = section.id;
      }
      setActive(current);
    }
    track();
    window.addEventListener("scroll", track, { passive: true });
    return () => window.removeEventListener("scroll", track);
  }, []);

  return (
    <header
      onKeyDown={(e) => {
        if (e.key === "Escape") setOpen(false);
      }}
    >
      <motion.div
        className="progress"
        aria-hidden="true"
        style={{ scaleX: scrollYProgress }}
      />
      <div className="wrap bar">
        <a
          className="logo"
          href="#home"
          onClick={() => setOpen(false)}
          aria-label="Yedhu Krishnan home"
        >
          YK<span>.</span>
        </a>
        <nav id="navigation" className={open ? "open" : ""}>
          {links.map((label) => (
            <a
              key={label}
              href={"#" + label.toLowerCase()}
              onClick={() => setOpen(false)}
              aria-current={
                active === label.toLowerCase() ? "location" : undefined
              }
            >
              {label}
            </a>
          ))}
        </nav>
        <div className="controls">
          <button
            className="square"
            onClick={toggle}
            aria-label={theme === "dark" ? "Use light theme" : "Use dark theme"}
          >
            {theme === "dark" ? <Sun /> : <Moon />}
          </button>
          <a
            className="btn primary"
            href="#contact"
            onClick={() => setOpen(false)}
          >
            Contact <ArrowUpRight />
          </a>
          <button
            className="square menu"
            aria-label="Toggle navigation"
            aria-expanded={open}
            aria-controls="navigation"
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}
