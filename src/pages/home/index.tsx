import { AboutSection } from './components/about-section'
import { ContactSection } from './components/contact-section'
import { ExperienceSection } from './components/experience-section'
import { HeroSection } from './components/hero-section'

export function HomePage() {
  return (
    <>
      <HeroSection />
      <AboutSection />
      <ExperienceSection />
      <ContactSection />
    </>
  )
}
