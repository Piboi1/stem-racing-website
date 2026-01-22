import Navbar from "@/components/Navbar";
import CarHeroScroll from "@/components/CarHeroScroll";
import TeamSection from "@/components/TeamSection";
import ContentSections from "@/components/ContentSections";
import ContactSection from "@/components/ContactSection";
import teamData from "@/data/team.json";

export default function Home() {
  return (
    <main className="bg-racing-black min-h-screen">
      <Navbar />
      <CarHeroScroll />
      <ContentSections />
      <TeamSection members={teamData} />
      <ContactSection />
    </main>
  );
}
