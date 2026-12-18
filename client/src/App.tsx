import { useState } from 'react';
import Navbar from './components/Navbar';
import HeroSection from './components/HeroSection';
import EcosystemSection from './components/EcosystemSection';
import WebDevelopmentSection from './components/WebDevelopmentSection';
// import ZensosSection from './components/ZensosSection';
// import ToolsPreviewSection from './components/ToolsPreviewSection';
import CtaSection from './components/CtaSection';
import ToolsDetailPage from './components/ToolsDetailPage';
import Footer from './components/Footer';

export function App() {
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
      <Navbar onNavigateHome={handleNavigateHome} />

      <main className="flex-1">
        {page === 'tools' ? (
          <ToolsDetailPage
            activeToolId={activeToolId}
            onBackHome={() => handleNavigateHome()}
          />
        ) : (
          <>
            {/* 1st Section: Hero */}
            <HeroSection />

            {/* 2nd Section: Our Products (5 Boxes -> Internal Tools Page) */}
            <EcosystemSection onOpenToolsPage={handleOpenToolsPage} />

            {/* 3rd Section: Tailored Web Solutions */}
            <WebDevelopmentSection />

            {/* Commented out on landing page — moved to internal ToolsDetailPage
            <ZensosSection />
            <ToolsPreviewSection onOpenToolsPage={handleOpenToolsPage} />
            */}

            {/* 4th Section: Hostinger Partner CTA */}
            <CtaSection />
          </>
        )}
      </main>

      <Footer
        onNavigateHome={handleNavigateHome}
        onOpenToolsPage={() => handleOpenToolsPage()}
      />
    </div>
  );
}

export default App;
