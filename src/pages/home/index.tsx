import { AboutSection } from './components/about-section'
import { ContactSection } from './components/contact-section'
import { ExperienceSection } from './components/experience-section'
import { HeroSection } from './components/hero-section'
import { ProjectsSection } from './components/projects-section'
import { StackSection } from './components/stack-section'
import { StudySection } from './components/study-section'
import { useScrollToHash } from './hooks/use-scroll-to-hash'

export function HomePage() {
  useScrollToHash()

  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ProjectsSection />
      <StudySection />
      <StackSection />
      <ContactSection />
    </>
  )
}
