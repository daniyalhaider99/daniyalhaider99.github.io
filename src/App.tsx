import React from 'react';
import Header from './components/Header';
import Home from './components/Home';
import About from './components/About';
import Skills from './components/Skills';
import Services from './components/Services';
import Works from './components/Works';
import Experience from './components/Experience';
import Testimonials from './components/Testimonials';
import Faq from './components/Faq';
import Contact from './components/Contact';
import Footer from './components/Footer';

const App: React.FC = () => (
  <>
    <a className="skip-link" href="#main">
      Skip to content
    </a>
    <Header />
    <main id="main">
      <Home />
      <About />
      <Services />
      <Works />
      <Experience />
      <Skills />
      <Testimonials />
      <Faq />
      <Contact />
    </main>
    <Footer />
  </>
);

export default App;
