"use client";

import Link from "next/link";
import { Menu, Moon, Sun, X } from "lucide-react";
import { useState } from "react";
import { useTheme } from "@/components/theme/ThemeProvider";
import { ScrollLink } from "@/components/shared/ScrollLink";

const links = [
  ["Experience", "#experience"],
  ["Work", "#work"],
  ["Creator", "#creator"],
  ["Contact", "#contact"],
] as const;

export function NavHeader() {
  const { theme, toggleTheme } = useTheme();
  const [open, setOpen] = useState(false);
  return (
    <header className="site-header">
      <div className="nav-inner">
        <Link className="wordmark" href="/" aria-label="Aditya Rawat home">AR<span>.</span></Link>
        <nav className="desktop-nav" aria-label="Main navigation">
          {links.map(([label, target]) => <ScrollLink key={target} target={target.slice(1)}>{label}</ScrollLink>)}
        </nav>
        <div className="nav-actions">
          <button className="icon-button" onClick={toggleTheme} aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
            {theme === "dark" ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button className="icon-button mobile-menu-button" onClick={() => setOpen(!open)} aria-label={open ? "Close navigation menu" : "Open navigation menu"} aria-expanded={open}>
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {open && <nav className="mobile-nav" aria-label="Mobile navigation">
        {links.map(([label, target]) => <ScrollLink key={target} target={target.slice(1)} onClick={() => setOpen(false)}>{label}</ScrollLink>)}
      </nav>}
    </header>
  );
}
