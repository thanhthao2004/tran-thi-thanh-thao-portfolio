import { Header } from "@/components/header"
import { Hero } from "@/components/hero"
import { SnapshotSection } from "@/components/snapshot-section"
import { CaseStudiesSection } from "@/components/case-studies-section"
import { ArtifactsSection } from "@/components/artifacts-section"
import { ExperienceSection } from "@/components/experience-section"
import { ApproachSection } from "@/components/approach-section"
import { ToolkitSection } from "@/components/toolkit-section"
import { EducationSection } from "@/components/education-section"
import { ContactSection } from "@/components/contact-section"
import { Footer } from "@/components/footer"

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <Hero />
        <SnapshotSection />
        <CaseStudiesSection />
        <ArtifactsSection />
        <ExperienceSection />
        <ApproachSection />
        <ToolkitSection />
        <EducationSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  )
}
