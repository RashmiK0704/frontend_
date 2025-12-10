import React from "react" ;
import HeroSection from "../components/HeroSection";
import Projects from "../components/Projects";
import Clients from "../components/Clients";
import ContactForm from "../components/ContactForm";
import Newsletter from "../components/Newsletter";
import Footer from "../components/Footer";

const LandingPage = () => {
  return (
    <>
      <HeroSection />
      <Projects />
      <Clients />
      <ContactForm />
      <Newsletter />
      <Footer />
    </>
  );
};

export default LandingPage;


