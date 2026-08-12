import { Navbar } from "@/components/landing/Navbar";
import { Hero } from "@/components/landing/Hero";
import { Steps } from "@/components/landing/Steps";
import { Footer } from "@/components/landing/Footer";

export default function Home() {
  return (
    <main>
      <div className="bg-goa-green-950">
        <Navbar />
        <Hero />
      </div>
      <Steps />
      <Footer />
    </main>
  );
}
