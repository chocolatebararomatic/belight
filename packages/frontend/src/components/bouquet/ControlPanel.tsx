"use client";

import React from "react";
import { motion } from "framer-motion";
import { WRAPPING_STYLES, RIBBON_STYLES } from "./flower-data";
import type { PlacedFlower } from "./flower-data";

interface ControlPanelProps {
  selectedFlower: PlacedFlower | null;
  wrappingId: string;
  ribbonId: string;
  totalFlowers: number;
  onWrappingChange: (id: string) => void;
  onRibbonChange: (id: string) => void;
  onRotateFlower: (delta: number) => void;
  onScaleFlower: (delta: number) => void;
  onClearAll: () => void;
  onRandomize: () => void;
}

export function ControlPanel({
  selectedFlower,
  wrappingId,
  ribbonId,
  totalFlowers,
  onWrappingChange,
  onRibbonChange,
  onRotateFlower,
  onScaleFlower,
  onClearAll,
  onRandomize,
}: ControlPanelProps) {
  return (
    <div className="w-full space-y-4">
      {/* Flower controls */}
      {selectedFlower && (
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 shadow-lg p-4"
        >
          <h3 className="text-sm font-semibold text-gray-700 mb-3">Adjust Flower</h3>

          <div className="space-y-3">
            {/* Rotation */}
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Rotation</label>
              <div className="flex gap-2">
                <button
                  onClick={() => onRotateFlower(-15)}
                  className="flex-1 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition-colors"
                >
                  &#x21BA; -15&deg;
                </button>
                <button
                  onClick={() => onRotateFlower(15)}
                  className="flex-1 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition-colors"
                >
                  &#x21BB; +15&deg;
                </button>
              </div>
            </div>

            {/* Scale */}
            <div>
              <label className="text-xs text-gray-500 mb-1 block">Size</label>
              <div className="flex gap-2">
                <button
                  onClick={() => onScaleFlower(-0.15)}
                  className="flex-1 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition-colors"
                >
                  Smaller
                </button>
                <button
                  onClick={() => onScaleFlower(0.15)}
                  className="flex-1 px-3 py-1.5 bg-gray-100 hover:bg-gray-200 rounded-lg text-sm transition-colors"
                >
                  Larger
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      )}

      {/* Wrapping */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 shadow-lg p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Wrapping</h3>
        <div className="grid grid-cols-3 gap-2">
          {WRAPPING_STYLES.map((wrap) => (
            <button
              key={wrap.id}
              onClick={() => onWrappingChange(wrap.id)}
              className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all text-center ${
                wrappingId === wrap.id
                  ? "ring-2 ring-pink-400 bg-pink-50"
                  : "bg-gray-50 hover:bg-gray-100"
              }`}
            >
              <div
                className="w-8 h-8 rounded-lg border border-gray-200"
                style={{
                  backgroundColor: wrap.color === "transparent" ? "#f9fafb" : wrap.color,
                  backgroundImage:
                    wrap.id === "none"
                      ? "repeating-linear-gradient(45deg, transparent, transparent 3px, #e5e7eb 3px, #e5e7eb 4px)"
                      : undefined,
                }}
              />
              <span className="text-[10px] text-gray-600">{wrap.name}</span>
            </button>
          ))}
        </div>
      </div>

      {/* Ribbon */}
      <div className="bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 shadow-lg p-4">
        <h3 className="text-sm font-semibold text-gray-700 mb-3">Ribbon</h3>
        <div className="flex flex-wrap gap-2">
          {RIBBON_STYLES.map((ribbon) => (
            <button
              key={ribbon.id}
              onClick={() => onRibbonChange(ribbon.id)}
              className={`w-9 h-9 rounded-full border-2 transition-all ${
                ribbonId === ribbon.id
                  ? "border-pink-400 scale-110 shadow-md"
                  : "border-gray-200 hover:border-gray-300"
              }`}
              style={{
                backgroundColor:
                  ribbon.color === "transparent" ? "#f9fafb" : ribbon.color,
                backgroundImage:
                  ribbon.id === "none"
                    ? "repeating-linear-gradient(45deg, transparent, transparent 3px, #e5e7eb 3px, #e5e7eb 4px)"
                    : undefined,
              }}
              title={ribbon.name}
            />
          ))}
        </div>
      </div>

      {/* Actions */}
      <div className="flex gap-2">
        <button
          onClick={onRandomize}
          className="flex-1 px-4 py-2.5 bg-gradient-to-r from-pink-500 to-rose-500 text-white rounded-xl text-sm font-medium hover:from-pink-600 hover:to-rose-600 transition-all shadow-md hover:shadow-lg"
        >
          &#x2728; Surprise Me
        </button>
        {totalFlowers > 0 && (
          <button
            onClick={onClearAll}
            className="px-4 py-2.5 bg-gray-100 text-gray-600 rounded-xl text-sm font-medium hover:bg-gray-200 transition-colors"
          >
            Clear
          </button>
        )}
      </div>

      {/* Flower count */}
      {totalFlowers > 0 && (
        <div className="text-center text-xs text-gray-400">
          {totalFlowers} flower{totalFlowers !== 1 ? "s" : ""} in your bouquet
        </div>
      )}
    </div>
  );
}
