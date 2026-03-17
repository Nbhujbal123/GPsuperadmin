// @ts-nocheck
import React from 'react';
import '../styles/global.css';
import Header from '../components/common/Header.tsx';
import Navbar from '../components/Navbar/Navbar.tsx';
import Marquee from '../components/common/Marquee.tsx';
import Hero from '../components/common/Hero.tsx';
import About from '../components/common/About.tsx';
import VisionMission from '../components/common/VisionMission.tsx';
import Services from '../components/common/Services.tsx';
import Notices from '../components/common/Notices.tsx';
import Contact from '../components/common/Contact.tsx';
import LogoCarousel from '../components/common/LogoCarousel.tsx';
import Footer from '../components/Footer/Footer.tsx';

const Home = () => {
  return (
    <div>
      <Header />
      <Navbar />
      <Marquee />
      <Hero />
      <About />
      <VisionMission />
      <Services />
      <Notices />
      <Contact />
      <LogoCarousel />
      <Footer />
    </div>
  );
};

export default Home;