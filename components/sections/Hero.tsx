import { ArrowDown, ArrowUpRight, Github, Instagram, Linkedin, Mail } from "lucide-react";
import Image from "next/image";
import { LiveContext } from "@/components/sections/LiveContext";
import { CopyProfileButton } from "@/components/sections/CopyProfileButton";
import { ScrollLink } from "@/components/shared/ScrollLink";

export function Hero() {
  return <section className="hero section-wrap" id="home">
    <div className="hero-copy">
      <p className="eyebrow hero-name"><span className="name-mark" aria-hidden="true" /> Aditya Rawat</p>
      <h1>I figure<br className="desktop-break" /> shit out<span className="accent-dot">.</span></h1>
      <p className="identity">Engineer <span>·</span> Builder <span>·</span> Creator</p>
      <p className="hero-intro">I like understanding how things work, building useful products, and sharing what I learn along the way.</p>
      <p className="hero-mantra">I learn, I explain, I build, I ship.</p>
      <div className="hero-actions">
        <ScrollLink target="work" className="button-primary">Selected work <ArrowDown size={16} /></ScrollLink>
        <a className="text-link" href="mailto:adityarawatmain@gmail.com">Get in touch <ArrowUpRight size={16} /></a>
      </div>
      <div className="social-links" aria-label="Social profiles">
        <a href="https://github.com/Aditya-Rawat01" target="_blank" rel="noreferrer" aria-label="GitHub"><Github size={17} /></a>
        <a href="https://www.linkedin.com/in/aditya-rawat-qwerty/" target="_blank" rel="noreferrer" aria-label="LinkedIn"><Linkedin size={17} /></a>
        <a href="https://www.instagram.com/adityadevlabs/" target="_blank" rel="noreferrer" aria-label="Instagram"><Instagram size={17} /></a>
        <a href="mailto:adityarawatmain@gmail.com" aria-label="Email"><Mail size={17} /></a>
      </div>
    </div>
    <aside className="hero-aside">
      <CopyProfileButton />
      <div className="portrait-placeholder">
        <Image src="/bw.jpeg" alt="Aditya Rawat, portrait in black and white" fill sizes="(max-width: 767px) calc(100vw - 40px), 390px" quality={90} priority className="portrait-image" />
      </div>
      <div className="context-panel">
        <p className="eyebrow">A little context</p>
        <div className="context-row context-current"><span>Now</span><strong>Software Engineer Intern @ INE</strong></div>
        <div className="context-row"><span>Creating</span><strong><a href="https://www.instagram.com/adityadevlabs/" target="_blank" rel="noreferrer">@adityadevlabs <ArrowUpRight size={13} /></a></strong></div>
        <LiveContext />
      </div>
    </aside>
  </section>;
}
