import React from 'react';
import Hero from '../components/Hero';
import Services from '../components/Services';
import Inspiration from '../components/Inspiration';
import Estimate from '../components/Estimate';
import Banner from '../components/Banner';
import Reviews from '../components/Reviews';
import Projects from '../components/Projects';
import Magazine from '../components/Magazine';
import Awards from '../components/Awards';
import FAQ from '../components/FAQ';
import CTA from '../components/CTA';
import Process from '../components/Process';

const Home = () => {
  return (
    <>
      <Hero />
      <Services />
      <Inspiration />
      <Process />
      <Estimate />
      <Banner />
      <Reviews />
      <Projects />
      <Magazine />
      <Awards />
      <FAQ />
      <CTA />
    </>
  );
};

export default Home;
