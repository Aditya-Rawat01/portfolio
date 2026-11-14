import { ArrowUpRight, Instagram } from "lucide-react";

export function BlogSection() {
  return <section className="creator-section" id="creator"><div className="section-wrap creator-inner">
    <div className="creator-heading"><p className="eyebrow">Creator <span className="mono">/ 03</span></p><h2>Learning out loud.</h2><p>I turn things I&apos;m learning into clear explanations—short-form videos for quick ideas, and longer notes when a topic deserves more room.</p></div>
    <div className="creator-links">
      <a className="creator-card" href="https://www.instagram.com/adityadevlabs/" target="_blank" rel="noreferrer"><span className="creator-icon"><Instagram size={19} /></span><span><small>SHORT-FORM EXPLAINERS</small><strong>Instagram <span>@adityadevlabs</span></strong></span><ArrowUpRight size={18} /></a>
      <a className="creator-card" href="https://medium.com/@adityarawatdev" target="_blank" rel="noreferrer"><span className="creator-icon medium-icon">M</span><span><small>LONG-FORM TECHNICAL WRITING</small><strong>Medium <span>@adityarawatdev</span></strong></span><ArrowUpRight size={18} /></a>
    </div>
  </div></section>;
}
