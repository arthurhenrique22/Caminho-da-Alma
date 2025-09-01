import AiQa from '@/components/ai-qa';
import { Cta } from '@/components/cta';
import { Footer } from '@/components/footer';
import { Header } from '@/components/header';
import { AboutDetailed } from '@/components/sections/about-detailed';
import { About } from '@/components/sections/about';
import { Faq } from '@/components/sections/faq';
import { Hero } from '@/components/sections/hero';
import { Support } from '@/components/sections/support';
import { TccInfo } from '@/components/sections/tcc-info';
import { Testimonials } from '@/components/sections/testimonials';
import { TreatmentAreas } from '@/components/sections/treatment-areas';

export default function Home() {
  return (
    <div className="flex flex-col min-h-dvh bg-background">
      <Header />
      <main className="flex-1">
        <Hero />
        <About />
        <TreatmentAreas />
        <TccInfo />
        <Support />
        <AboutDetailed />
        <Testimonials />
        <Faq />
        <AiQa />
        <Cta />
      </main>
      <Footer />
    </div>
  );
}
