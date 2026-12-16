import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EcosystemSection from './components/EcosystemSection';
import WebDevelopmentSection from './components/WebDevelopmentSection';
import ZensosSection from './components/ZensosSection';
import TaskFlowSection from './components/TaskFlowSection';
import WorkFrameSection from './components/WorkFrameSection';
import ViewPointSection from './components/ViewPointSection';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

export function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar onOpenContact={() => setContactOpen(true)} />

      <main className="flex-1">
        {/* 1st Section: Hero */}
        <HeroSection onOpenContact={() => setContactOpen(true)} />

        {/* 2nd Section: Core Platforms & Digital Solutions */}
        <EcosystemSection />

        {/* 3rd Section: Website Development (CMS Platforms vs Custom Full-Stack) */}
        <WebDevelopmentSection onOpenContact={() => setContactOpen(true)} />

        {/* 3rd Section: Zensos E-Commerce Platform */}
        <ZensosSection onOpenContact={() => setContactOpen(true)} />

        {/* 4th Section: Task Flow Internal Workflow System */}
        <TaskFlowSection onOpenContact={() => setContactOpen(true)} />

        {/* 5th Section: WorkFrame Creative Showcase Platform */}
        <WorkFrameSection />

        {/* 6th Section: ViewPoint Analytics Dashboard */}
        <ViewPointSection onOpenContact={() => setContactOpen(true)} />
      </main>

      <Footer onOpenContact={() => setContactOpen(true)} />

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}

export default App;
