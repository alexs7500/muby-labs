'use client';

import React, { useState, useEffect } from 'react';
import { MubyLabsNavbar } from '@/components/mubylabs/MubyLabsNavbar';
import { MubyLabsLabHero } from '@/components/mubylabs/MubyLabsLabHero';
import { MubyLabsInteractiveLab } from '@/components/mubylabs/MubyLabsInteractiveLab';
import { MubyLabsScoreSection } from '@/components/mubylabs/MubyLabsScoreSection';
import { MubyLabsFooter } from '@/components/mubylabs/MubyLabsFooter';
import { MubyLabsQuickModal } from '@/components/mubylabs/MubyLabsQuickModal';
import { LabToolId, ModalSectionId } from '@/components/mubylabs/mubylabsData';

export default function Home() {
  const [activeTool, setActiveTool] = useState<LabToolId>('builder');
  const [modalSection, setModalSection] = useState<ModalSectionId>(null);

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
        e.preventDefault();
        setModalSection((prev) => (prev === 'search' ? null : 'search'));
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, []);

  return (
    <div className="min-h-screen flex flex-col bg-[#0a0a0d] text-white" suppressHydrationWarning>
      <MubyLabsNavbar onOpenModal={setModalSection} />

      <main className="flex-1">
        <MubyLabsLabHero activeTool={activeTool} onSelectTool={setActiveTool} />
        <MubyLabsInteractiveLab activeTool={activeTool} onSelectTool={setActiveTool} />
        <MubyLabsScoreSection onOpenModal={setModalSection} />
      </main>

      <MubyLabsFooter onOpenModal={setModalSection} />

      <MubyLabsQuickModal
        section={modalSection}
        onClose={() => setModalSection(null)}
        onSelectTool={setActiveTool}
      />
    </div>
  );
}
