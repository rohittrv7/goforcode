import { LandingNavbar } from "@/components/codehelp-landing/LandingNavbar";
import { CodeHelpHero } from "@/components/codehelp-landing/CodeHelpHero";
import { PlacementMarquee } from "@/components/codehelp-landing/PlacementMarquee";
import { PlacementScroll } from "@/components/codehelp-landing/PlacementScroll";
import { CoursesShowcase } from "@/components/codehelp-landing/CoursesShowcase";
import { FeeStructureSection } from "@/components/codehelp-landing/FeeStructureSection";
import { WhyCodeHelp } from "@/components/codehelp-landing/WhyCodeHelp";
import { EnquirySection } from "@/components/codehelp-landing/EnquirySection";
import { CodeHelpFooter } from "@/components/codehelp-landing/CodeHelpFooter";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingNavbar />
      <main className="pt-8">
        <CodeHelpHero />
        <PlacementMarquee />
        <PlacementScroll />
        <CoursesShowcase />
        <FeeStructureSection />
        <WhyCodeHelp />
        <EnquirySection />
      </main>
      <CodeHelpFooter />
    </div>
  );
}
