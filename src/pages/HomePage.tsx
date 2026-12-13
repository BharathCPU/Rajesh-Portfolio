import { HeroSection } from '../components/home/HeroSection';
import { IntroSection } from '../components/home/IntroSection';
import { SelectedWorkSection } from '../components/home/SelectedWorkSection';
import { ProcessSection } from '../components/home/ProcessSection';
import { AboutSection } from '../components/home/AboutSection';
import { ResumeSection } from '../components/home/ResumeSection';
import { FaqSection } from '../components/home/FaqSection';
import { ClosingSection } from '../components/home/ClosingSection';

export function HomePage({ ready }: { ready: boolean }) {
  return (
    <>
      <HeroSection ready={ready} />
      <IntroSection />
      <SelectedWorkSection />
      <ProcessSection />
      <AboutSection />
      <ResumeSection />
      <FaqSection />
      <ClosingSection />
    </>
  );
}
