"use client";

import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { FLOWER_TYPES, GREENERY, type FlowerType } from "./flower-data";
import { FlowerSVG } from "./FlowerSVG";

interface FlowerPaletteProps {
  onSelectFlower: (flowerId: string, color: string) => void;
  onSelectGreenery: (greeneryId: string) => void;
}

export function FlowerPalette({ onSelectFlower, onSelectGreenery }: FlowerPaletteProps) {
  const [selectedFlower, setSelectedFlower] = useState<FlowerType | null>(null);
  const [activeTab, setActiveTab] = useState<"flowers" | "greenery">("flowers");

  return (
    <div className="w-full bg-white/80 backdrop-blur-sm rounded-2xl border border-gray-100 shadow-lg overflow-hidden">
      {/* Tabs */}
      <div className="flex border-b border-gray-100">
        <button
          onClick={() => setActiveTab("flowers")}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === "flowers"
              ? "text-pink-600 border-b-2 border-pink-500 bg-pink-50/50"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Flowers
        </button>
        <button
          onClick={() => setActiveTab("greenery")}
          className={`flex-1 px-4 py-3 text-sm font-medium transition-colors ${
            activeTab === "greenery"
              ? "text-green-600 border-b-2 border-green-500 bg-green-50/50"
              : "text-gray-500 hover:text-gray-700"
          }`}
        >
          Greenery
        </button>
      </div>

      <div className="p-4">
        <AnimatePresence mode="wait">
          {activeTab === "flowers" ? (
            <motion.div
              key="flowers"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              {/* Flower type grid */}
              <div className="grid grid-cols-4 gap-2 mb-4">
                {FLOWER_TYPES.map((flower) => (
                  <motion.button
                    key={flower.id}
                    whileHover={{ scale: 1.08 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() =>
                      setSelectedFlower(selectedFlower?.id === flower.id ? null : flower)
                    }
                    className={`flex flex-col items-center gap-1 p-2 rounded-xl transition-all ${
                      selectedFlower?.id === flower.id
                        ? "bg-pink-100 ring-2 ring-pink-400 shadow-md"
                        : "bg-gray-50 hover:bg-gray-100"
                    }`}
                  >
                    <span className="text-2xl">{flower.emoji}</span>
                    <span className="text-[10px] font-medium text-gray-600 leading-tight">
                      {flower.name}
                    </span>
                  </motion.button>
                ))}
              </div>

              {/* Color picker for selected flower */}
              <AnimatePresence>
                {selectedFlower && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.25 }}
                    className="overflow-hidden"
                  >
                    <div className="pt-3 border-t border-gray-100">
                      <p className="text-xs text-gray-500 mb-2">
                        Pick a color for your {selectedFlower.name}
                      </p>
                      <div className="flex flex-wrap gap-2">
                        {selectedFlower.colors.map((color) => (
                          <motion.button
                            key={color}
                            whileHover={{ scale: 1.2 }}
                            whileTap={{ scale: 0.9 }}
                            onClick={() => {
                              onSelectFlower(selectedFlower.id, color);
                            }}
                            className="group relative"
                          >
                            <div
                              className="w-9 h-9 rounded-full border-2 border-white shadow-md hover:shadow-lg transition-shadow"
                              style={{ backgroundColor: color }}
                            />
                            <div className="absolute -bottom-8 left-1/2 -translate-x-1/2 opacity-0 group-hover:opacity-100 transition-opacity">
                              <FlowerSVG flowerId={selectedFlower.id} color={color} size={40} />
                            </div>
                          </motion.button>
                        ))}
                      </div>

                      {/* Preview */}
                      <div className="mt-4 flex justify-center">
                        <div className="bg-gray-50 rounded-xl p-3">
                          <FlowerSVG
                            flowerId={selectedFlower.id}
                            color={selectedFlower.colors[0]}
                            size={80}
                          />
                          <p className="text-[10px] text-gray-400 text-center mt-1">
                            {selectedFlower.description}
                          </p>
                        </div>
                      </div>
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ) : (
            <motion.div
              key="greenery"
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.2 }}
            >
              <div className="grid grid-cols-2 gap-3">
                {GREENERY.map((green) => (
                  <motion.button
                    key={green.id}
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                    onClick={() => onSelectGreenery(green.id)}
                    className="flex items-center gap-2 p-3 rounded-xl bg-green-50 hover:bg-green-100 transition-colors"
                  >
                    <div
                      className="w-6 h-6 rounded-full"
                      style={{ backgroundColor: green.color }}
                    />
                    <span className="text-sm text-gray-700">{green.name}</span>
                  </motion.button>
                ))}
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}
