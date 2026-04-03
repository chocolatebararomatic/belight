export interface FlowerType {
  id: string;
  name: string;
  emoji: string;
  colors: string[];
  petalCount: number;
  size: "small" | "medium" | "large";
  description: string;
}

export interface PlacedFlower {
  id: string;
  flowerId: string;
  color: string;
  x: number;
  y: number;
  rotation: number;
  scale: number;
  zIndex: number;
}

export interface BouquetState {
  flowers: PlacedFlower[];
  wrapping: string;
  ribbon: string;
  name: string;
}

export const FLOWER_TYPES: FlowerType[] = [
  {
    id: "rose",
    name: "Rose",
    emoji: "\u{1F339}",
    colors: ["#E63946", "#F4A0A8", "#FADADD", "#FFE5EC", "#8B0000", "#FF6B6B"],
    petalCount: 5,
    size: "medium",
    description: "Classic and romantic",
  },
  {
    id: "tulip",
    name: "Tulip",
    emoji: "\u{1F337}",
    colors: ["#FF6B35", "#FFD700", "#FF69B4", "#9B59B6", "#E74C3C", "#FFFFFF"],
    petalCount: 6,
    size: "medium",
    description: "Elegant and cheerful",
  },
  {
    id: "sunflower",
    name: "Sunflower",
    emoji: "\u{1F33B}",
    colors: ["#FFD700", "#FFA500", "#F4A460", "#DAA520"],
    petalCount: 12,
    size: "large",
    description: "Bright and joyful",
  },
  {
    id: "daisy",
    name: "Daisy",
    emoji: "\u{1F33C}",
    colors: ["#FFFFFF", "#FFE4E1", "#E6E6FA", "#F0FFF0"],
    petalCount: 8,
    size: "small",
    description: "Simple and sweet",
  },
  {
    id: "lavender",
    name: "Lavender",
    emoji: "\u{1FAB7}",
    colors: ["#9B59B6", "#8E44AD", "#D4A5FF", "#C8A2C8"],
    petalCount: 4,
    size: "small",
    description: "Calming and fragrant",
  },
  {
    id: "cherry-blossom",
    name: "Cherry Blossom",
    emoji: "\u{1F338}",
    colors: ["#FFB7C5", "#FF69B4", "#FFC0CB", "#FFD1DC"],
    petalCount: 5,
    size: "small",
    description: "Delicate and fleeting",
  },
  {
    id: "lily",
    name: "Lily",
    emoji: "\u{1FAB7}",
    colors: ["#FFFFFF", "#FFF8DC", "#FFEFD5", "#FF8C00", "#FF1493"],
    petalCount: 6,
    size: "large",
    description: "Majestic and pure",
  },
  {
    id: "peony",
    name: "Peony",
    emoji: "\u{1F33A}",
    colors: ["#FF69B4", "#FFB6C1", "#DB7093", "#C71585", "#FFDEAD"],
    petalCount: 10,
    size: "large",
    description: "Lush and luxurious",
  },
];

export const WRAPPING_STYLES = [
  { id: "kraft", name: "Kraft Paper", color: "#C4A882", pattern: "solid" },
  { id: "white-tissue", name: "White Tissue", color: "#F8F8FF", pattern: "solid" },
  { id: "pink-tissue", name: "Pink Tissue", color: "#FFD1DC", pattern: "solid" },
  { id: "newspaper", name: "Newspaper", color: "#E8E0D0", pattern: "lines" },
  { id: "burlap", name: "Burlap", color: "#DEB887", pattern: "texture" },
  { id: "none", name: "No Wrap", color: "transparent", pattern: "none" },
];

export const RIBBON_STYLES = [
  { id: "satin-red", name: "Red Satin", color: "#DC143C" },
  { id: "satin-pink", name: "Pink Satin", color: "#FF69B4" },
  { id: "satin-gold", name: "Gold Satin", color: "#DAA520" },
  { id: "satin-white", name: "White Satin", color: "#FFFAF0" },
  { id: "twine", name: "Natural Twine", color: "#C4A882" },
  { id: "none", name: "No Ribbon", color: "transparent" },
];

export const GREENERY = [
  { id: "eucalyptus", name: "Eucalyptus", color: "#7BA05B" },
  { id: "fern", name: "Fern", color: "#4F7942" },
  { id: "babys-breath", name: "Baby's Breath", color: "#F5F5F5" },
  { id: "ivy", name: "Ivy", color: "#355E3B" },
];
