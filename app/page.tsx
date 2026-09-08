import { AboutSection } from "@/components/about-section";
import { ContactSection } from "@/components/contact-section";
import { HomeSection } from "@/components/home-section";
import { ProjectsSection } from "@/components/projects-section";
import Navigation from "@/components/Navigation";
import MusicPlayer from "@/components/MusicPlayer";
export default function Page() {
  return (
    <div className="flex flex-col h-screen">
      <Navigation /> 
      <HomeSection />
      <AboutSection />
      <ProjectsSection />
      <ContactSection />
      <MusicPlayer />
    </div>
  );
}
