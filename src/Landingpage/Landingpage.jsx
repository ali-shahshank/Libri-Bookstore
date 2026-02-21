import React from "react";
import Navigation from "../Navigation/Navigation";
import Hero from "../Hero/Hero";
import Cta from "../CTA/Cta";
import Bestsellers from "../Bestsellers/Bestsellers";
import Arrivals from "../Arrivals/Arrivals";
import LandingCatalog from "../LandingCatalog/LandingCatalog";
import DeliveryCard from "../DeliveryCard/DeliveryCard";
import Subscribe from "../Subscribe/Subscribe";
import Footer from "../Footer/Footer";

const Landingpage = () => {
  return (
    <>
      <Navigation />
      <Hero />
      <Cta />
      <Bestsellers />
      <Arrivals />
      <LandingCatalog />
      <DeliveryCard />
      <Subscribe />
      <Footer />
    </>
  );
};

export default Landingpage;
