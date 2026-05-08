import { Navbar } from "@/features/landing/navbar";
import { Hero } from "@/features/landing/hero";
import { TrustedBy } from "@/features/landing/trusted-by";
import { Features } from "@/features/landing/features";
import { Showcase } from "@/features/landing/showcase";
import { Pricing } from "@/features/landing/pricing";
import { Testimonials } from "@/features/landing/testimonials";
import { FAQ } from "@/features/landing/faq";
import { FinalCTA } from "@/features/landing/cta";
import { Footer } from "@/features/landing/footer";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <TrustedBy />
        <Features />
        <Showcase />
        <Pricing />
        <Testimonials />
        <FAQ />
        <FinalCTA />
      </main>
      <Footer />
    </>
  );
}
