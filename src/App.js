import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import Phone from "./components/Phone";
import HowItWorks from "./components/HowItWorks";
import Benefits from "./components/Benefits";
import Testimonials from "./components/Testimonials";
import Pricing from "./components/Pricing";
import FAQ from "./components/FAQ";
import Footer from "./components/Footer";

function App() {
  return (
    <div className="bg-[#e9f1ec] min-h-screen">
      

      {/* Top Section */}
      <div className="px-4 pt-4">

  <div className="bg-[#eef3ef] rounded-[40px] max-w-7xl mx-auto shadow-[0_20px_80px_rgba(0,0,0,0.08)] overflow-hidden">

    <Navbar />
    <Hero />
    <Phone />

  </div>

</div>

      {/* Sections */}
      <div className="space-y-0">
      <HowItWorks />
      <Benefits />
      <Testimonials />
      <Pricing />
      <FAQ />
      <Footer />

      </div>

    </div>
  );
}

export default App;