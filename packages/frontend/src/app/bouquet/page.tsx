"use client";

import React, { useState, useCallback, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FlowerPalette } from "@/components/bouquet/FlowerPalette";
import { BouquetCanvas } from "@/components/bouquet/BouquetCanvas";
import { ControlPanel } from "@/components/bouquet/ControlPanel";
import { FLOWER_TYPES, WRAPPING_STYLES, RIBBON_STYLES } from "@/components/bouquet/flower-data";
import type { PlacedFlower } from "@/components/bouquet/flower-data";

interface GreeneryItem {
  id: string;
  greeneryId: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
}

let nextId = 1;
function genId() {
  return `flower-${nextId++}-${Date.now()}`;
}

export default function BouquetPage() {
  const [flowers, setFlowers] = useState<PlacedFlower[]>([]);
  const [greenery, setGreenery] = useState<GreeneryItem[]>([]);
  const [wrappingId, setWrappingId] = useState("kraft");
  const [ribbonId, setRibbonId] = useState("satin-pink");
  const [selectedPlacedId, setSelectedPlacedId] = useState<string | null>(null);
  const [bouquetName, setBouquetName] = useState("");
  const [showShareToast, setShowShareToast] = useState(false);
  const [panelOpen, setPanelOpen] = useState(true);

  const ribbon = RIBBON_STYLES.find((r) => r.id === ribbonId);

  const addFlower = useCallback((flowerId: string, color: string) => {
    const id = genId();
    const newFlower: PlacedFlower = {
      id,
      flowerId,
      color,
      x: 30 + Math.random() * 40,
      y: 15 + Math.random() * 35,
      rotation: -30 + Math.random() * 60,
      scale: 0.8 + Math.random() * 0.4,
      zIndex: 10 + Math.floor(Math.random() * 20),
    };
    setFlowers((prev) => [...prev, newFlower]);
    setSelectedPlacedId(id);
  }, []);

  const addGreenery = useCallback((greeneryId: string) => {
    const id = `green-${nextId++}-${Date.now()}`;
    const item: GreeneryItem = {
      id,
      greeneryId,
      x: 20 + Math.random() * 60,
      y: 25 + Math.random() * 35,
      rotation: -45 + Math.random() * 90,
      scale: 0.7 + Math.random() * 0.5,
    };
    setGreenery((prev) => [...prev, item]);
  }, []);

  const updateFlower = useCallback((id: string, updates: Partial<PlacedFlower>) => {
    setFlowers((prev) => prev.map((f) => (f.id === id ? { ...f, ...updates } : f)));
  }, []);

  const removeFlower = useCallback((id: string) => {
    setFlowers((prev) => prev.filter((f) => f.id !== id));
    setSelectedPlacedId(null);
  }, []);

  const selectedFlower = flowers.find((f) => f.id === selectedPlacedId) ?? null;

  const handleRotate = useCallback(
    (delta: number) => {
      if (!selectedPlacedId) return;
      setFlowers((prev) =>
        prev.map((f) =>
          f.id === selectedPlacedId ? { ...f, rotation: f.rotation + delta } : f
        )
      );
    },
    [selectedPlacedId]
  );

  const handleScale = useCallback(
    (delta: number) => {
      if (!selectedPlacedId) return;
      setFlowers((prev) =>
        prev.map((f) =>
          f.id === selectedPlacedId
            ? { ...f, scale: Math.max(0.3, Math.min(2, f.scale + delta)) }
            : f
        )
      );
    },
    [selectedPlacedId]
  );

  const handleClearAll = useCallback(() => {
    setFlowers([]);
    setGreenery([]);
    setSelectedPlacedId(null);
  }, []);

  const handleRandomize = useCallback(() => {
    const newFlowers: PlacedFlower[] = [];
    const count = 5 + Math.floor(Math.random() * 6);

    for (let i = 0; i < count; i++) {
      const type = FLOWER_TYPES[Math.floor(Math.random() * FLOWER_TYPES.length)];
      const color = type.colors[Math.floor(Math.random() * type.colors.length)];
      newFlowers.push({
        id: genId(),
        flowerId: type.id,
        color,
        x: 20 + Math.random() * 60,
        y: 10 + Math.random() * 45,
        rotation: -40 + Math.random() * 80,
        scale: 0.7 + Math.random() * 0.5,
        zIndex: 10 + i,
      });
    }

    const newGreenery: GreeneryItem[] = [];
    const greenTypes = ["eucalyptus", "fern", "babys-breath", "ivy"];
    for (let i = 0; i < 3; i++) {
      newGreenery.push({
        id: `green-${nextId++}-${Date.now()}`,
        greeneryId: greenTypes[Math.floor(Math.random() * greenTypes.length)],
        x: 15 + Math.random() * 70,
        y: 20 + Math.random() * 40,
        rotation: -60 + Math.random() * 120,
        scale: 0.6 + Math.random() * 0.6,
      });
    }

    const wrap = WRAPPING_STYLES[Math.floor(Math.random() * (WRAPPING_STYLES.length - 1))];
    const rib = RIBBON_STYLES[Math.floor(Math.random() * (RIBBON_STYLES.length - 1))];

    setFlowers(newFlowers);
    setGreenery(newGreenery);
    setWrappingId(wrap.id);
    setRibbonId(rib.id);
    setSelectedPlacedId(null);
  }, []);

  const handleShare = useCallback(() => {
    setShowShareToast(true);
    setTimeout(() => setShowShareToast(false), 2500);
  }, []);

  return (
    <div className="min-h-screen bg-gradient-to-br from-rose-50 via-pink-50 to-fuchsia-50">
      {/* Header */}
      <header className="sticky top-0 z-50 bg-white/70 backdrop-blur-md border-b border-pink-100">
        <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <motion.span
              className="text-2xl"
              animate={{ rotate: [0, -10, 10, 0] }}
              transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
            >
              &#x1F490;
            </motion.span>
            <div>
              <h1 className="text-lg font-bold text-gray-800">Bouquet Builder</h1>
              <p className="text-xs text-gray-500">Arrange your perfect bouquet</p>
            </div>
          </div>

          <div className="flex items-center gap-3">
            {/* Bouquet name */}
            <input
              type="text"
              value={bouquetName}
              onChange={(e) => setBouquetName(e.target.value)}
              placeholder="Name your bouquet..."
              className="hidden sm:block px-3 py-1.5 text-sm bg-white/50 border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-pink-300 focus:border-pink-300 w-48"
            />

            <button
              onClick={() => setPanelOpen(!panelOpen)}
              className="sm:hidden px-3 py-1.5 bg-pink-100 text-pink-600 rounded-lg text-sm font-medium"
            >
              {panelOpen ? "Canvas" : "Tools"}
            </button>

            <button
              onClick={handleShare}
              className="px-4 py-1.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-lg text-sm font-medium hover:from-pink-600 hover:to-rose-600 transition-all shadow-sm"
            >
              Share
            </button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="max-w-7xl mx-auto px-4 py-6">
        <div className="flex flex-col sm:flex-row gap-6">
          {/* Left sidebar - Palette + Controls */}
          <aside
            className={`w-full sm:w-72 shrink-0 space-y-4 ${
              !panelOpen ? "hidden sm:block" : ""
            }`}
          >
            <FlowerPalette onSelectFlower={addFlower} onSelectGreenery={addGreenery} />
            <ControlPanel
              selectedFlower={selectedFlower}
              wrappingId={wrappingId}
              ribbonId={ribbonId}
              totalFlowers={flowers.length}
              onWrappingChange={setWrappingId}
              onRibbonChange={setRibbonId}
              onRotateFlower={handleRotate}
              onScaleFlower={handleScale}
              onClearAll={handleClearAll}
              onRandomize={handleRandomize}
            />
          </aside>

          {/* Canvas */}
          <div className={`flex-1 ${panelOpen ? "hidden sm:block" : ""}`}>
            <BouquetCanvas
              flowers={flowers}
              greenery={greenery}
              wrappingId={wrappingId}
              ribbonColor={ribbon?.color ?? "transparent"}
              selectedFlowerId={selectedPlacedId}
              onUpdateFlower={updateFlower}
              onRemoveFlower={removeFlower}
              onSelectPlacedFlower={setSelectedPlacedId}
            />

            {/* Quick tips */}
            <div className="mt-4 flex flex-wrap gap-2 justify-center">
              {[
                "Click a flower type, then pick a color to add it",
                "Drag flowers to rearrange them",
                "Click a placed flower to rotate or resize it",
              ].map((tip, i) => (
                <span
                  key={i}
                  className="px-3 py-1 bg-white/60 text-gray-500 text-xs rounded-full border border-gray-100"
                >
                  {tip}
                </span>
              ))}
            </div>
          </div>
        </div>
      </main>

      {/* Share toast */}
      <AnimatePresence>
        {showShareToast && (
          <motion.div
            initial={{ opacity: 0, y: 50 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 50 }}
            className="fixed bottom-6 left-1/2 -translate-x-1/2 z-50 px-6 py-3 bg-gray-900 text-white rounded-xl shadow-2xl text-sm"
          >
            Bouquet snapshot copied! (Share feature coming soon)
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
