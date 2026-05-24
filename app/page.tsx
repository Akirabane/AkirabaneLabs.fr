import Nav from "../components/interactive/Nav";
import Hero from "../components/sections/Hero";
import Problems from "../components/sections/Problems";
import Solution from "../components/sections/Solution";
import Services from "../components/sections/Services";
import Pricing from "../components/sections/Pricing";
import Delivery from "../components/sections/Delivery";
import About from "../components/sections/About";
import Why from "../components/sections/Why";
import Process from "../components/sections/Process";
import Work from "../components/sections/Work";
import Testimonials from "../components/sections/Testimonials";
import FAQ from "../components/sections/FAQ";
import Contact from "../components/sections/Contact";
import Tech from "../components/sections/Tech";
import Footer from "../components/sections/Footer";
import SnapNav from "../components/interactive/SnapNav";
import ScrollSnap from "../components/interactive/ScrollSnap";
import ChatBot from "../components/interactive/ChatBot";
import { SITE_CONFIG } from "../lib/content";

export default function Home() {
  const cfg = SITE_CONFIG;

  const snapItems = [
    { id: "top", label: "Accueil" },
    { id: "problems", label: "Constat" },
    { id: "solution", label: "Solution" },
    { id: "services", label: "Services" },
    { id: "pricing", label: "Tarifs" },
    { id: "delivery", label: "Livraison" },
    { id: "about", label: "À propos" },
    { id: "why", label: "Pourquoi" },
    { id: "process", label: "Process" },
    ...(cfg.showWork ? [{ id: "work", label: "Réalisations" }] : []),
    ...(cfg.showTestimonials ? [{ id: "testimonials", label: "Avis" }] : []),
    { id: "faq", label: "FAQ" },
    { id: "contact", label: "Contact" },
  ];

  return (
    <>
      <Nav logo={cfg.logo as "slash"} />
      <main>
        <Hero slogan={cfg.slogan} />
        <Problems />
        <Solution />
        <Services />
        <Pricing />
        <Delivery />
        <About />
        <Why />
        <Process />
        {cfg.showWork && <Work />}
        {cfg.showTestimonials && <Testimonials />}
        <FAQ />
        <Contact />
        {cfg.showTicker && <Tech />}
      </main>
      <Footer logo={cfg.logo as "slash"} />

      <SnapNav items={snapItems} />
      <ScrollSnap snapIds={snapItems.map((i) => i.id)} />
      {cfg.showChatbot && <ChatBot />}
    </>
  );
}
