import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import WebDevelopmentSection from './components/WebDevelopmentSection';
import ZensosSection from './components/ZensosSection';
import ConnectInsideOutSection from './components/ConnectInsideOutSection';
import TaskFlowSection from './components/TaskFlowSection';
import WorkFrameSection from './components/WorkFrameSection';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

export function App() {
  const [contactOpen, setContactOpen] = useState(false);

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar onOpenContact={() => setContactOpen(true)} />

      <main className="flex-1">
        {/* 1st Section: Our Work & Digital Tools */}
        <HeroSection onOpenContact={() => setContactOpen(true)} />

        {/* 2nd Section: Website Development (WordPress vs Custom Full-Stack) */}
        <WebDevelopmentSection onOpenContact={() => setContactOpen(true)} />

        {/* 3rd Section: Zensos E-Commerce Platform */}
        <ZensosSection onOpenContact={() => setContactOpen(true)} />

        {/* 4th Section: Connect Inside Out Media Vertical */}
        <ConnectInsideOutSection onOpenContact={() => setContactOpen(true)} />

        {/* 5th Section: Task Flow Internal Workflow System */}
        <TaskFlowSection onOpenContact={() => setContactOpen(true)} />

        {/* 6th Section: WorkFrame Creative Showcase Platform */}
        <WorkFrameSection onOpenContact={() => setContactOpen(true)} />
      </main>

      <Footer onOpenContact={() => setContactOpen(true)} />

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}

export default App;
