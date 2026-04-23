import React from 'react';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import Services from './components/Services';
import Inspiration from './components/Inspiration';
import Estimate from './components/Estimate';
import Banner from './components/Banner';
import Reviews from './components/Reviews';
import Projects from './components/Projects';
import Magazine from './components/Magazine';
import Awards from './components/Awards';
import FAQ from './components/FAQ';
import CTA from './components/CTA';
import Footer from './components/Footer';
import Process from './components/Process';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import Home from './pages/Home';
import DesignIdeas from './pages/DesignIdeas';
import MagazinePage from './pages/MagazinePage';
import ProjectsPage from './pages/ProjectsPage';
import StoreLocator from './pages/StoreLocator';
import Cities from './pages/Cities';

// Scroll to top on route change
function ScrollToTop() {
  const { pathname } = useLocation();
  React.useEffect(() => {
    window.scrollTo(0, 0);
  }, [pathname]);
  return null;
}

export default function App() {
  return (
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-white selection:bg-[#F0B90B] selection:text-[#333] flex flex-col">
        <Navbar />
        <main className="flex-grow">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/design-ideas" element={<DesignIdeas />} />
            <Route path="/magazine" element={<MagazinePage />} />
            <Route path="/projects" element={<ProjectsPage />} />
            <Route path="/store-locator" element={<StoreLocator />} />
            <Route path="/cities" element={<Cities />} />
            <Route path="*" element={<Home />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}
