import { Header } from '@/app/components/Header';
import { HeroNew } from '@/app/components/HeroNew';
import { Services } from '@/app/components/Services';
import { ProcessTimeline } from '@/app/components/ProcessTimeline';
import { Advantages } from '@/app/components/Advantages';
import { Brands } from '@/app/components/Brands';
import { Contact } from '@/app/components/Contact';
import { SeoFooterText } from '@/app/components/SeoFooterText';
import { Footer } from '@/app/components/Footer';

export function HomePage() {
  return (
    <div className="size-full">
      <Header />
      <HeroNew />
      <Services />
      <ProcessTimeline />
      <Advantages />
      <Brands />
      <Contact />
      <SeoFooterText />
      <Footer />
    </div>
  );
}