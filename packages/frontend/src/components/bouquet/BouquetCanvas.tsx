"use client";

import React, { useRef, useCallback } from "react";
import { motion, AnimatePresence } from "framer-motion";
import type { PlacedFlower } from "./flower-data";
import { FLOWER_TYPES, WRAPPING_STYLES, GREENERY } from "./flower-data";
import { FlowerSVG } from "./FlowerSVG";

interface GreeneryItem {
  id: string;
  greeneryId: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
}

interface BouquetCanvasProps {
  flowers: PlacedFlower[];
  greenery: GreeneryItem[];
  wrappingId: string;
  ribbonColor: string;
  selectedFlowerId: string | null;
  onUpdateFlower: (id: string, updates: Partial<PlacedFlower>) => void;
  onRemoveFlower: (id: string) => void;
  onSelectPlacedFlower: (id: string | null) => void;
}

function GreeneryLeaf({ type, color }: { type: string; color: string }) {
  switch (type) {
    case "eucalyptus":
      return (
        <svg width="50" height="80" viewBox="0 0 50 80" fill="none">
          <path d="M25 0 L25 80" stroke={color} strokeWidth="1.5" />
          {Array.from({ length: 6 }).map((_, i) => (
            <ellipse
              key={i}
              cx={25 + (i % 2 === 0 ? -8 : 8)}
              cy={10 + i * 11}
              rx="8"
              ry="5"
              fill={color}
              opacity={0.7 + i * 0.03}
              transform={`rotate(${i % 2 === 0 ? -20 : 20} ${25 + (i % 2 === 0 ? -8 : 8)} ${10 + i * 11})`}
            />
          ))}
        </svg>
      );
    case "fern":
      return (
        <svg width="50" height="80" viewBox="0 0 50 80" fill="none">
          <path d="M25 5 Q25 40 25 75" stroke={color} strokeWidth="1.5" />
          {Array.from({ length: 8 }).map((_, i) => (
            <path
              key={i}
              d={
                i % 2 === 0
                  ? `M25 ${10 + i * 8} Q15 ${6 + i * 8} 10 ${10 + i * 8}`
                  : `M25 ${10 + i * 8} Q35 ${6 + i * 8} 40 ${10 + i * 8}`
              }
              stroke={color}
              strokeWidth="1"
              fill={color}
              opacity={0.5}
            />
          ))}
        </svg>
      );
    case "babys-breath":
      return (
        <svg width="50" height="80" viewBox="0 0 50 80" fill="none">
          <path d="M25 80 Q20 40 25 20" stroke="#8BA880" strokeWidth="1" />
          <path d="M25 40 Q15 30 10 20" stroke="#8BA880" strokeWidth="0.8" />
          <path d="M25 35 Q35 25 40 15" stroke="#8BA880" strokeWidth="0.8" />
          {[
            [25, 18],
            [10, 18],
            [40, 13],
            [20, 30],
            [32, 22],
            [15, 25],
            [38, 20],
            [25, 12],
          ].map(([cx, cy], i) => (
            <circle key={i} cx={cx} cy={cy} r="2.5" fill={color} opacity={0.9} />
          ))}
        </svg>
      );
    case "ivy":
      return (
        <svg width="50" height="80" viewBox="0 0 50 80" fill="none">
          <path d="M25 75 Q20 50 25 25 Q30 10 25 0" stroke={color} strokeWidth="1.5" />
          {Array.from({ length: 5 }).map((_, i) => (
            <path
              key={i}
              d={`M${25 + (i % 2 === 0 ? -2 : 2)} ${15 + i * 12}
                  Q${25 + (i % 2 === 0 ? -15 : 15)} ${10 + i * 12}
                  ${25 + (i % 2 === 0 ? -10 : 10)} ${5 + i * 12}
                  Q${25 + (i % 2 === 0 ? -5 : 5)} ${8 + i * 12}
                  ${25 + (i % 2 === 0 ? -2 : 2)} ${15 + i * 12}Z`}
              fill={color}
              opacity={0.7}
            />
          ))}
        </svg>
      );
    default:
      return null;
  }
}

export function BouquetCanvas({
  flowers,
  greenery,
  wrappingId,
  ribbonColor,
  selectedFlowerId,
  onUpdateFlower,
  onRemoveFlower,
  onSelectPlacedFlower,
}: BouquetCanvasProps) {
  const canvasRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ startX: number; startY: number; origX: number; origY: number } | null>(null);

  const wrapping = WRAPPING_STYLES.find((w) => w.id === wrappingId);

  const handlePointerDown = useCallback(
    (e: React.PointerEvent, flower: PlacedFlower) => {
      e.stopPropagation();
      e.preventDefault();
      onSelectPlacedFlower(flower.id);
      const target = e.currentTarget as HTMLElement;
      target.setPointerCapture(e.pointerId);
      dragRef.current = {
        startX: e.clientX,
        startY: e.clientY,
        origX: flower.x,
        origY: flower.y,
      };
    },
    [onSelectPlacedFlower]
  );

  const handlePointerMove = useCallback(
    (e: React.PointerEvent, flower: PlacedFlower) => {
      if (!dragRef.current) return;
      const canvas = canvasRef.current;
      if (!canvas) return;
      const rect = canvas.getBoundingClientRect();
      const dx = e.clientX - dragRef.current.startX;
      const dy = e.clientY - dragRef.current.startY;
      const newX = Math.max(0, Math.min(100, dragRef.current.origX + (dx / rect.width) * 100));
      const newY = Math.max(0, Math.min(100, dragRef.current.origY + (dy / rect.height) * 100));
      onUpdateFlower(flower.id, { x: newX, y: newY });
    },
    [onUpdateFlower]
  );

  const handlePointerUp = useCallback(() => {
    dragRef.current = null;
  }, []);

  return (
    <div
      ref={canvasRef}
      className="relative w-full aspect-[3/4] rounded-2xl overflow-hidden shadow-2xl"
      style={{
        background: "linear-gradient(180deg, #f0fdf4 0%, #ecfdf5 30%, #d1fae5 100%)",
      }}
      onClick={() => onSelectPlacedFlower(null)}
    >
      {/* Subtle background pattern */}
      <div
        className="absolute inset-0 opacity-[0.03]"
        style={{
          backgroundImage:
            "radial-gradient(circle at 2px 2px, #166534 1px, transparent 0)",
          backgroundSize: "24px 24px",
        }}
      />

      {/* Wrapping paper (bottom portion) */}
      {wrapping && wrapping.id !== "none" && (
        <div className="absolute bottom-0 left-0 right-0 h-[40%] z-10">
          <svg viewBox="0 0 400 200" className="w-full h-full" preserveAspectRatio="none">
            <defs>
              {wrapping.pattern === "lines" && (
                <pattern id="newsprint" width="20" height="4" patternUnits="userSpaceOnUse">
                  <line x1="0" y1="2" x2="20" y2="2" stroke="#999" strokeWidth="0.5" opacity="0.3" />
                </pattern>
              )}
              {wrapping.pattern === "texture" && (
                <pattern id="burlap" width="8" height="8" patternUnits="userSpaceOnUse">
                  <rect width="8" height="8" fill="transparent" />
                  <line x1="0" y1="0" x2="8" y2="0" stroke="#A0855B" strokeWidth="0.5" opacity="0.3" />
                  <line x1="0" y1="0" x2="0" y2="8" stroke="#A0855B" strokeWidth="0.5" opacity="0.3" />
                </pattern>
              )}
            </defs>
            {/* Cone shape */}
            <path
              d="M50 0 L0 200 L400 200 L350 0 Z"
              fill={wrapping.color}
              opacity={0.9}
            />
            {wrapping.pattern === "lines" && (
              <path d="M50 0 L0 200 L400 200 L350 0 Z" fill="url(#newsprint)" />
            )}
            {wrapping.pattern === "texture" && (
              <path d="M50 0 L0 200 L400 200 L350 0 Z" fill="url(#burlap)" />
            )}
            {/* Fold detail */}
            <path
              d="M80 0 Q60 20 70 40"
              fill="none"
              stroke="rgba(0,0,0,0.08)"
              strokeWidth="2"
            />
            <path
              d="M320 0 Q340 20 330 40"
              fill="none"
              stroke="rgba(0,0,0,0.08)"
              strokeWidth="2"
            />
          </svg>

          {/* Ribbon */}
          {ribbonColor !== "transparent" && (
            <div className="absolute top-0 left-1/2 -translate-x-1/2 -translate-y-2 z-20">
              <svg width="80" height="50" viewBox="0 0 80 50">
                {/* Bow */}
                <path
                  d="M40 20 Q25 5 15 15 Q10 20 20 25 Q30 28 40 20Z"
                  fill={ribbonColor}
                  opacity={0.9}
                />
                <path
                  d="M40 20 Q55 5 65 15 Q70 20 60 25 Q50 28 40 20Z"
                  fill={ribbonColor}
                  opacity={0.85}
                />
                {/* Tails */}
                <path
                  d="M35 22 Q25 35 20 45"
                  stroke={ribbonColor}
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                />
                <path
                  d="M45 22 Q55 35 60 45"
                  stroke={ribbonColor}
                  strokeWidth="4"
                  fill="none"
                  strokeLinecap="round"
                />
                {/* Knot */}
                <circle cx="40" cy="20" r="4" fill={ribbonColor} />
              </svg>
            </div>
          )}
        </div>
      )}

      {/* Greenery layer (behind flowers) */}
      {greenery.map((g) => {
        const greenData = GREENERY.find((gr) => gr.id === g.greeneryId);
        if (!greenData) return null;
        return (
          <motion.div
            key={g.id}
            className="absolute z-[5]"
            initial={{ opacity: 0, scale: 0 }}
            animate={{ opacity: 1, scale: g.scale }}
            style={{
              left: `${g.x}%`,
              top: `${g.y}%`,
              transform: `translate(-50%, -50%) rotate(${g.rotation}deg) scale(${g.scale})`,
            }}
          >
            <GreeneryLeaf type={g.greeneryId} color={greenData.color} />
          </motion.div>
        );
      })}

      {/* Flowers */}
      <AnimatePresence>
        {flowers.map((flower) => {
          const flowerType = FLOWER_TYPES.find((f) => f.id === flower.flowerId);
          const isSelected = selectedFlowerId === flower.id;
          const size = flowerType?.size === "large" ? 80 : flowerType?.size === "small" ? 50 : 65;

          return (
            <motion.div
              key={flower.id}
              initial={{ opacity: 0, scale: 0, rotate: 0 }}
              animate={{
                opacity: 1,
                scale: flower.scale,
                rotate: flower.rotation,
              }}
              exit={{ opacity: 0, scale: 0 }}
              transition={{ type: "spring", stiffness: 300, damping: 25 }}
              className="absolute cursor-grab active:cursor-grabbing"
              style={{
                left: `${flower.x}%`,
                top: `${flower.y}%`,
                transform: `translate(-50%, -50%)`,
                zIndex: isSelected ? 50 : flower.zIndex,
              }}
              onPointerDown={(e) => handlePointerDown(e, flower)}
              onPointerMove={(e) => handlePointerMove(e, flower)}
              onPointerUp={handlePointerUp}
            >
              {/* Selection ring */}
              {isSelected && (
                <motion.div
                  className="absolute -inset-3 rounded-full border-2 border-pink-400 border-dashed"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1, rotate: 360 }}
                  transition={{ rotate: { duration: 8, repeat: Infinity, ease: "linear" } }}
                />
              )}
              <FlowerSVG flowerId={flower.flowerId} color={flower.color} size={size} />

              {/* Delete button */}
              {isSelected && (
                <motion.button
                  initial={{ opacity: 0, scale: 0 }}
                  animate={{ opacity: 1, scale: 1 }}
                  className="absolute -top-2 -right-2 w-5 h-5 bg-red-500 text-white rounded-full text-[10px] flex items-center justify-center shadow-md hover:bg-red-600 z-50"
                  onClick={(e) => {
                    e.stopPropagation();
                    onRemoveFlower(flower.id);
                  }}
                >
                  x
                </motion.button>
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>

      {/* Empty state */}
      {flowers.length === 0 && greenery.length === 0 && (
        <div className="absolute inset-0 flex items-center justify-center">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="text-center text-gray-400"
          >
            <p className="text-4xl mb-2">&#x1F490;</p>
            <p className="text-sm font-medium">Pick flowers to start building</p>
            <p className="text-xs mt-1">Choose from the palette on the left</p>
          </motion.div>
        </div>
      )}
    </div>
  );
}
