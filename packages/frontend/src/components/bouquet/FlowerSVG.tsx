"use client";

import React from "react";

interface FlowerSVGProps {
  flowerId: string;
  color: string;
  size?: number;
}

export function FlowerSVG({ flowerId, color, size = 60 }: FlowerSVGProps) {
  const darken = (hex: string, amount: number) => {
    const num = parseInt(hex.replace("#", ""), 16);
    const r = Math.max(0, (num >> 16) - amount);
    const g = Math.max(0, ((num >> 8) & 0x00ff) - amount);
    const b = Math.max(0, (num & 0x0000ff) - amount);
    return `#${(r << 16 | g << 8 | b).toString(16).padStart(6, "0")}`;
  };

  const lighten = (hex: string, amount: number) => {
    const num = parseInt(hex.replace("#", ""), 16);
    const r = Math.min(255, (num >> 16) + amount);
    const g = Math.min(255, ((num >> 8) & 0x00ff) + amount);
    const b = Math.min(255, (num & 0x0000ff) + amount);
    return `#${(r << 16 | g << 8 | b).toString(16).padStart(6, "0")}`;
  };

  const centerColor = darken(color, 40);
  const petalLight = lighten(color, 30);

  switch (flowerId) {
    case "rose":
      return (
        <svg width={size} height={size} viewBox="0 0 100 120" fill="none">
          {/* Stem */}
          <path d="M50 65 L50 115" stroke="#4A7C3F" strokeWidth="3" strokeLinecap="round" />
          <path d="M50 85 Q35 75 30 80" stroke="#4A7C3F" strokeWidth="2" fill="none" />
          <ellipse cx="28" cy="80" rx="6" ry="3" fill="#5A8A4F" transform="rotate(-30 28 80)" />
          {/* Outer petals */}
          {[0, 72, 144, 216, 288].map((angle, i) => (
            <ellipse
              key={i}
              cx="50"
              cy="30"
              rx="18"
              ry="24"
              fill={i % 2 === 0 ? color : petalLight}
              transform={`rotate(${angle} 50 45)`}
              opacity={0.9}
            />
          ))}
          {/* Inner spiral petals */}
          {[0, 90, 180, 270].map((angle, i) => (
            <ellipse
              key={`inner-${i}`}
              cx="50"
              cy="36"
              rx="10"
              ry="15"
              fill={darken(color, 15)}
              transform={`rotate(${angle} 50 45)`}
              opacity={0.85}
            />
          ))}
          {/* Center */}
          <circle cx="50" cy="45" r="6" fill={centerColor} opacity={0.7} />
        </svg>
      );

    case "tulip":
      return (
        <svg width={size} height={size} viewBox="0 0 100 120" fill="none">
          <path d="M50 60 L50 115" stroke="#4A7C3F" strokeWidth="3" strokeLinecap="round" />
          <path d="M50 90 Q65 82 62 75" stroke="#4A7C3F" strokeWidth="2" fill="none" />
          <ellipse cx="63" cy="75" rx="7" ry="3" fill="#5A8A4F" transform="rotate(20 63 75)" />
          {/* Tulip cup petals */}
          <path d="M50 15 Q30 30 35 60 Q42 55 50 55 Q58 55 65 60 Q70 30 50 15Z" fill={color} />
          <path d="M50 15 Q70 30 65 60 Q58 55 50 55 L50 15Z" fill={petalLight} opacity={0.7} />
          <path d="M42 25 Q50 20 58 25 Q55 40 50 45 Q45 40 42 25Z" fill={darken(color, 20)} opacity={0.5} />
        </svg>
      );

    case "sunflower":
      return (
        <svg width={size} height={size} viewBox="0 0 100 120" fill="none">
          <path d="M50 65 L50 115" stroke="#4A7C3F" strokeWidth="4" strokeLinecap="round" />
          <path d="M50 80 Q30 70 25 75" stroke="#4A7C3F" strokeWidth="2" fill="none" />
          <ellipse cx="23" cy="75" rx="8" ry="4" fill="#5A8A4F" transform="rotate(-20 23 75)" />
          {/* Outer petals */}
          {Array.from({ length: 14 }).map((_, i) => (
            <ellipse
              key={i}
              cx="50"
              cy="22"
              rx="6"
              ry="16"
              fill={i % 2 === 0 ? color : darken(color, 20)}
              transform={`rotate(${i * 25.7} 50 45)`}
            />
          ))}
          {/* Center disk */}
          <circle cx="50" cy="45" r="14" fill="#5D3A1A" />
          <circle cx="50" cy="45" r="11" fill="#8B4513" />
          {/* Seeds pattern */}
          {Array.from({ length: 8 }).map((_, i) => (
            <circle
              key={`seed-${i}`}
              cx={50 + Math.cos(i * 0.785) * 6}
              cy={45 + Math.sin(i * 0.785) * 6}
              r="1.5"
              fill="#3E2510"
            />
          ))}
        </svg>
      );

    case "daisy":
      return (
        <svg width={size} height={size} viewBox="0 0 100 120" fill="none">
          <path d="M50 60 L50 115" stroke="#4A7C3F" strokeWidth="2" strokeLinecap="round" />
          <path d="M50 95 Q38 88 35 92" stroke="#4A7C3F" strokeWidth="1.5" fill="none" />
          <ellipse cx="33" cy="92" rx="5" ry="2.5" fill="#5A8A4F" transform="rotate(-25 33 92)" />
          {/* Petals */}
          {Array.from({ length: 10 }).map((_, i) => (
            <ellipse
              key={i}
              cx="50"
              cy="28"
              rx="7"
              ry="16"
              fill={color}
              stroke={darken(color, 15)}
              strokeWidth="0.5"
              transform={`rotate(${i * 36} 50 45)`}
              opacity={0.95}
            />
          ))}
          {/* Center */}
          <circle cx="50" cy="45" r="9" fill="#FFD700" />
          <circle cx="50" cy="45" r="6" fill="#FFA500" />
        </svg>
      );

    case "lavender":
      return (
        <svg width={size} height={size} viewBox="0 0 100 120" fill="none">
          <path d="M50 50 L50 115" stroke="#6B8E5A" strokeWidth="2" strokeLinecap="round" />
          {/* Flower buds along stem */}
          {Array.from({ length: 7 }).map((_, i) => (
            <React.Fragment key={i}>
              <ellipse
                cx={50 + (i % 2 === 0 ? -4 : 4)}
                cy={15 + i * 6}
                rx="5"
                ry="4"
                fill={i < 2 ? petalLight : color}
                opacity={0.7 + i * 0.04}
              />
              <ellipse
                cx={50 + (i % 2 === 0 ? 4 : -4)}
                cy={18 + i * 6}
                rx="5"
                ry="4"
                fill={color}
                opacity={0.6 + i * 0.04}
              />
            </React.Fragment>
          ))}
        </svg>
      );

    case "cherry-blossom":
      return (
        <svg width={size} height={size} viewBox="0 0 100 120" fill="none">
          <path d="M50 60 L50 115" stroke="#8B6F5C" strokeWidth="2" strokeLinecap="round" />
          <path d="M50 80 Q38 70 42 65" stroke="#8B6F5C" strokeWidth="1.5" fill="none" />
          {/* 5 heart-shaped petals */}
          {[0, 72, 144, 216, 288].map((angle, i) => (
            <g key={i} transform={`rotate(${angle} 50 42)`}>
              <path
                d="M50 25 Q44 18 40 25 Q36 32 50 42 Q64 32 60 25 Q56 18 50 25Z"
                fill={color}
                opacity={0.85}
              />
            </g>
          ))}
          {/* Center stamens */}
          <circle cx="50" cy="42" r="5" fill="#FFD700" opacity={0.8} />
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <circle
              key={`stamen-${i}`}
              cx={50 + Math.cos((angle * Math.PI) / 180) * 4}
              cy={42 + Math.sin((angle * Math.PI) / 180) * 4}
              r="1.2"
              fill="#FF6B6B"
            />
          ))}
        </svg>
      );

    case "lily":
      return (
        <svg width={size} height={size} viewBox="0 0 100 120" fill="none">
          <path d="M50 65 L50 115" stroke="#4A7C3F" strokeWidth="3" strokeLinecap="round" />
          {/* 6 pointed petals */}
          {[0, 60, 120, 180, 240, 300].map((angle, i) => (
            <path
              key={i}
              d="M50 15 Q42 30 45 50 L50 48 L55 50 Q58 30 50 15Z"
              fill={i % 2 === 0 ? color : petalLight}
              transform={`rotate(${angle} 50 45)`}
              opacity={0.9}
            />
          ))}
          {/* Stamens */}
          {[0, 72, 144, 216, 288].map((angle, i) => (
            <React.Fragment key={`st-${i}`}>
              <line
                x1="50"
                y1="45"
                x2={50 + Math.cos((angle * Math.PI) / 180) * 8}
                y2={45 + Math.sin((angle * Math.PI) / 180) * 8}
                stroke="#7A6B3A"
                strokeWidth="1"
              />
              <circle
                cx={50 + Math.cos((angle * Math.PI) / 180) * 9}
                cy={45 + Math.sin((angle * Math.PI) / 180) * 9}
                r="2"
                fill="#C4952A"
              />
            </React.Fragment>
          ))}
        </svg>
      );

    case "peony":
      return (
        <svg width={size} height={size} viewBox="0 0 100 120" fill="none">
          <path d="M50 65 L50 115" stroke="#4A7C3F" strokeWidth="3" strokeLinecap="round" />
          <path d="M50 85 Q35 78 32 83" stroke="#4A7C3F" strokeWidth="2" fill="none" />
          <ellipse cx="30" cy="83" rx="7" ry="3" fill="#5A8A4F" transform="rotate(-25 30 83)" />
          {/* Many layered petals for fullness */}
          {Array.from({ length: 8 }).map((_, i) => (
            <ellipse
              key={`outer-${i}`}
              cx="50"
              cy="26"
              rx="15"
              ry="22"
              fill={petalLight}
              transform={`rotate(${i * 45} 50 45)`}
              opacity={0.6}
            />
          ))}
          {Array.from({ length: 6 }).map((_, i) => (
            <ellipse
              key={`mid-${i}`}
              cx="50"
              cy="32"
              rx="12"
              ry="16"
              fill={color}
              transform={`rotate(${i * 60 + 15} 50 45)`}
              opacity={0.75}
            />
          ))}
          {Array.from({ length: 5 }).map((_, i) => (
            <ellipse
              key={`inner-${i}`}
              cx="50"
              cy="37"
              rx="8"
              ry="11"
              fill={darken(color, 15)}
              transform={`rotate(${i * 72 + 30} 50 45)`}
              opacity={0.8}
            />
          ))}
          <circle cx="50" cy="45" r="5" fill={centerColor} opacity={0.5} />
        </svg>
      );

    default:
      return (
        <svg width={size} height={size} viewBox="0 0 100 120" fill="none">
          <circle cx="50" cy="45" r="20" fill={color} />
          <path d="M50 65 L50 115" stroke="#4A7C3F" strokeWidth="3" />
        </svg>
      );
  }
}
