import AboutPreview from "../components/home/AboutPreview";
import ContactCta from "../components/home/ContactCta";
import FeaturedProjects from "../components/home/FeaturedProjects";
import HeroSection from "../components/home/HeroSection";
import SkillsPreview from "../components/home/SkillsPreview";

export default function Home() {
  return (
    <>
      <HeroSection />
      <AboutPreview />
      <SkillsPreview />
      <FeaturedProjects />
      <ContactCta />
    </>
  );
}
