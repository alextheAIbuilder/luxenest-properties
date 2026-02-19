import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import FeaturedListings from "@/components/FeaturedListings";
import MarketInsights from "@/components/MarketInsights";
import ConciergeServices from "@/components/ConciergeServices";
import AgentTeam from "@/components/AgentTeam";
import Testimonials from "@/components/Testimonials";
import ShowingRequestForm from "@/components/ShowingRequestForm";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main className="bg-black min-h-screen">
      <Navbar />
      <Hero />
      <FeaturedListings />
      <MarketInsights />
      <ConciergeServices />
      <AgentTeam />
      <Testimonials />
      <ShowingRequestForm />
      <Footer />
    </main>
  );
}
