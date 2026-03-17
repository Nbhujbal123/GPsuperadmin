// @ts-nocheck
import React from 'react';
import '../styles/global.css';
import Header from '../components/common/Header.tsx';
import Navbar from '../components/Navbar/Navbar.tsx';
import Gallery from '../components/common/Gallery.tsx';
import Footer from '../components/Footer/Footer.tsx';

const GalleryPage = () => {
  return (
    <div>
      <Header />
      <Navbar />
      <Gallery />
      <Footer />
    </div>
  );
};

export default GalleryPage;