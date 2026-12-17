import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EcosystemSection from './components/EcosystemSection';
import WebDevelopmentSection from './components/WebDevelopmentSection';
import ZensosSection from './components/ZensosSection';
import ToolsPreviewSection from './components/ToolsPreviewSection';
import ToolsDetailPage from './components/ToolsDetailPage';
import Footer from './components/Footer';
import ContactModal from './components/ContactModal';

export function App() {
  const [contactOpen, setContactOpen] = useState(false);
  const [page, setPage] = useState<'home' | 'tools'>('home');
  const [activeToolId, setActiveToolId] = useState<string | undefined>(undefined);

  const handleOpenToolsPage = (toolId?: string) => {
    setActiveToolId(toolId);
    setPage('tools');
  };

  const handleNavigateHome = (sectionId?: string) => {
    setPage('home');
    setActiveToolId(undefined);
    if (sectionId) {
      setTimeout(() => {
        const el = document.getElementById(sectionId);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 60);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar
        currentPage={page}
        onNavigateHome={handleNavigateHome}
        onOpenToolsPage={() => handleOpenToolsPage()}
        onOpenContact={() => setContactOpen(true)}
      />

      <main className="flex-1">
        {page === 'tools' ? (
          <ToolsDetailPage
            activeToolId={activeToolId}
            onBackHome={() => handleNavigateHome()}
            onOpenContact={() => setContactOpen(true)}
          />
        ) : (
          <>
            {/* 1st Section: Hero */}
            <HeroSection onOpenContact={() => setContactOpen(true)} />

            {/* 2nd Section: What We Build (3-Column Grid) */}
            <EcosystemSection onOpenToolsPage={handleOpenToolsPage} />

            {/* 3rd Section: Tailored Web Solutions (Single Column) */}
            <WebDevelopmentSection onOpenContact={() => setContactOpen(true)} />

            {/* 4th Section: Zensos (Direct External Link) */}
            <ZensosSection />

            {/* 5th Section: Tools Overview + Button to Internal Tools Page */}
            <ToolsPreviewSection onOpenToolsPage={handleOpenToolsPage} />
          </>
        )}
      </main>

      <Footer
        onNavigateHome={handleNavigateHome}
        onOpenToolsPage={() => handleOpenToolsPage()}
        onOpenContact={() => setContactOpen(true)}
      />

      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </div>
  );
}

export default App;
