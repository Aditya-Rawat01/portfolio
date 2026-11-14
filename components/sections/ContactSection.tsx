import { ArrowUpRight } from "lucide-react";
import { experience } from "@/content";
import { ScrollLink } from "@/components/shared/ScrollLink";

function dateLabel(date: string) {
  const [year, month] = date.split("-").map(Number);
  return new Date(year, month - 1).toLocaleDateString("en-US", { month: "short", year: "numeric" });
}

export function ExperienceSection() {
  const roles = [{ organization: "INE", title: "Software Engineer Intern", startDate: "2026-11", endDate: null }, ...experience];
  return <section className="section-wrap content-section" id="experience"><div className="section-heading"><div><p className="eyebrow">Experience <span className="mono">/ 02</span></p><h2>Where I&apos;ve worked.</h2></div></div>
    <div className="experience-list">{roles.map((role) => <article className="experience-item" key={role.organization}><div><h3>{role.organization}</h3><p>{role.title}</p>{role.organization.startsWith("Play") && <p className="experience-detail">Worked on the Zapu checkout system and internal admin dashboard, integrating a Next.js and TypeScript frontend with a Java and MongoDB backend.</p>}</div><span className="date-range">{dateLabel(role.startDate)} — {role.endDate ? dateLabel(role.endDate) : "Present"}</span></article>)}</div>
  </section>;
}

export function ContactSection() {
  return <section className="contact-section" id="contact"><div className="section-wrap contact-inner"><div><p className="eyebrow">Contact <span className="mono">/ 04</span></p><h2>Have a good problem?<br />Let&apos;s figure it out.</h2><p className="contact-copy">Good problems, thoughtful teams, and curious people are always worth a conversation.</p><a className="contact-email" href="mailto:adityarawatmain@gmail.com">Get in touch <ArrowUpRight size={17} /></a></div></div></section>;
}

export function SiteFooter() {
  return <footer className="site-footer"><div className="section-wrap footer-inner">
    <div className="footer-identity"><ScrollLink target="home" className="footer-name">Aditya Rawat<span>.</span></ScrollLink><p>Engineer · Builder · Creator</p></div>
    <nav className="footer-links" aria-label="Social and contact links">
      <a href="https://github.com/Aditya-Rawat01" target="_blank" rel="noreferrer">GitHub</a>
      <a href="https://www.linkedin.com/in/aditya-rawat-qwerty/" target="_blank" rel="noreferrer">LinkedIn</a>
      <a href="https://www.instagram.com/adityadevlabs/" target="_blank" rel="noreferrer">Instagram</a>
      <a href="https://medium.com/@adityarawatdev" target="_blank" rel="noreferrer">Medium</a>
      <a href="mailto:adityarawatmain@gmail.com">Email</a>
    </nav>
    <div className="footer-bottom"><span>© {new Date().getFullYear()} Aditya Rawat</span><ScrollLink target="home" className="back-to-top">Back to top <span aria-hidden="true">↑</span></ScrollLink></div>
  </div></footer>;
}
