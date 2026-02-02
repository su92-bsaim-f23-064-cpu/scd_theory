import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Services from "@/components/Services";
import Gallery from "@/components/Gallery";

export default function Home() {
  return (
    <main className="min-h-screen bg-[#050520] text-white font-sans selection:bg-blue-500 selection:text-white">
      <Navbar />
      <Hero />
      <Services />
      <Gallery />
    </main>
  );
}