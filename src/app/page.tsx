"use client";

import { useEffect, useState } from "react";
import { ArcadeModal } from "@/components/ArcadeModal";
import { CommandPalette } from "@/components/CommandPalette";
import { ContactSection } from "@/components/ContactSection";
import { EngineeringSection } from "@/components/EngineeringSection";
import { Footer } from "@/components/Footer";
import { HeroSection } from "@/components/HeroSection";
import { Navbar } from "@/components/Navbar";
import { NotesSection } from "@/components/NotesSection";
import { ProductsSection } from "@/components/ProductsSection";
import { StoriesSection } from "@/components/StoriesSection";
import { ToolsModal } from "@/components/ToolsModal";

export default function HomePage() {
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [toolsOpen, setToolsOpen] = useState(false);
  const [arcadeGame, setArcadeGame] = useState<"snake" | "breakout" | "dodger" | null>(null);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === "k") {
        e.preventDefault();
        setPaletteOpen((prev) => !prev);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  return (
    <main className="min-h-screen w-full max-w-full overflow-x-clip flex flex-col justify-between">
      <Navbar
        onOpenPalette={() => setPaletteOpen(true)}
        onOpenTools={() => setToolsOpen(true)}
        onOpenArcade={() => setArcadeGame("snake")}
      />

      <HeroSection
        onOpenTools={() => setToolsOpen(true)}
        onOpenPalette={() => setPaletteOpen(true)}
      />

      <EngineeringSection />

      <ProductsSection onOpenArcade={(game) => setArcadeGame(game ?? "snake")} />

      <NotesSection />

      <StoriesSection />

      <ContactSection />

      <Footer />

      {paletteOpen && (
        <CommandPalette
          onClose={() => setPaletteOpen(false)}
          onOpenTools={() => setToolsOpen(true)}
          onOpenArcade={() => setArcadeGame("snake")}
        />
      )}

      {toolsOpen && <ToolsModal onClose={() => setToolsOpen(false)} />}

      {arcadeGame && (
        <ArcadeModal initialGame={arcadeGame} onClose={() => setArcadeGame(null)} />
      )}
    </main>
  );
}
