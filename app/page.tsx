import { NavHeader } from "@/components/layout/NavHeader";
import { Hero } from "@/components/sections/Hero";
import { BlogSection } from "@/components/sections/BlogSection";
import { ContactSection, ExperienceSection, SiteFooter } from "@/components/sections/ContactSection";
import { ProjectCarousel } from "@/components/sections/ProjectCarousel";

export default function Home() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <NavHeader />
      <main className="flex flex-col">
        <Hero />
        <ExperienceSection />
        <ProjectCarousel />
        <BlogSection />
        <ContactSection />
        <SiteFooter />
      </main>
    </div>
  );
}
