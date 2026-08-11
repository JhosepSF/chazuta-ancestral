import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Tradition from './components/Tradition';
import ProductCatalog from './components/ProductCatalog';
import FeaturedSection from './components/FeaturedSection';
import Associations from './components/Associations';
import ChazutaSection from './components/ChazutaSection';
import Gallery from './components/Gallery';
import Contact from './components/Contact';
import Footer from './components/Footer';

function App() {
  return (
    <>
      <Navbar />
      <main>
        <Hero />
        <Tradition />
        <ProductCatalog />
        <FeaturedSection />
        <Associations />
        <ChazutaSection />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </>
  );
}

export default App;
