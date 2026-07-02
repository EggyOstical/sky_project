import { AboutSection } from "@/components/about-section";
import { HomeSection } from "@/components/home-section";

export default function Page() {
  return (
    <div className="flex flex-col h-screen">
      <HomeSection />
      <AboutSection />
    </div>
  );
}
