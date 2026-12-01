export interface Product {
  id: string;
  slug: string;
  name: string;
  tagline: string;
  category: "Device" | "Bundle" | "Accessory";
  price: number;
  badge?: string;
  inStock: boolean;
  finish: string;
  accentHex: string;
  description: string;
  highlights: string[];
  specs: {
    battery: string;
    connectivity: string;
    license: string;
  };
}

export const PRODUCTS: Product[] = [
  {
    id: "razzle-pebble-core",
    slug: "razzle-pebble",
    name: "Razzle Pebble",
    tagline: "Our flagship pocket-sized communication & creative companion.",
    category: "Device",
    price: 149,
    badge: "Bestseller",
    inStock: true,
    finish: "Royal Cobalt",
    accentHex: "#2563EB",
    description:
      "Designed to live in your coat pocket, diaper bag, or kitchen bowl. Razzle Pebble replaces noisy screens with a tactile dial, warm voice postcards, and gentle creative prompts you can use anywhere.",
    highlights: [
      "Screen-free voice postcards & story starters",
      "7-day battery life with USB-C fast charging",
      "100% open-source firmware (MIT / CERN-OHL)",
      "Splash-resistant soft-touch recycled shell",
    ],
    specs: {
      battery: "7 days active / 21 days standby",
      connectivity: "Wi-Fi, BLE 5.3 & offline local mode",
      license: "Open-Source Hardware & Firmware",
    },
  },
  {
    id: "razzle-pebble-duo",
    slug: "razzle-pebble-family-duo",
    name: "Razzle Pebble Family Duo",
    tagline: "Two paired Pebbles for parent-and-child or co-parent connection.",
    category: "Bundle",
    price: 269,
    badge: "Save $29",
    inStock: true,
    finish: "Cobalt + Sky Mist",
    accentHex: "#3B82F6",
    description:
      "Pre-paired right out of the box so families can exchange warm voice notes, bedtime story prompts, and quiet check-ins across rooms or across town—no phone required for kids.",
    highlights: [
      "2x Razzle Pebble devices (Cobalt & Mist)",
      "Pre-paired private family mesh channel",
      "Includes 2x braided linen wrist lanyards",
      "24-card printed Creative Rituals deck",
    ],
    specs: {
      battery: "7 days per device",
      connectivity: "Encrypted family relay + local P2P",
      license: "Open-Source Hardware & Firmware",
    },
  },
  {
    id: "razzle-studio-edition",
    slug: "razzle-pebble-studio",
    name: "Razzle Pebble Studio",
    tagline: "Expanded memory, studio-grade mic, and programmable NFC tiles.",
    category: "Device",
    price: 199,
    badge: "New",
    inStock: true,
    finish: "Deep Navy",
    accentHex: "#1E3A8A",
    description:
      "Built for creative families, homeschoolers, and tinkerers. Record multi-track audio stories, tap NFC story tiles, and customize every lighting cue and prompt pack via our open-source SDK.",
    highlights: [
      "Dual-capsule warm condenser microphone",
      "64 GB local encrypted audio storage",
      "Includes 6 programmable NFC Story Tiles",
      "Direct Python & WebUSB prompt scripting",
    ],
    specs: {
      battery: "10 days active",
      connectivity: "Wi-Fi, BLE 5.3, NFC & WebUSB",
      license: "Open-Source Hardware & Firmware",
    },
  },
  {
    id: "creative-rituals-deck",
    slug: "creative-rituals-nfc-pack",
    name: "Creative Rituals NFC Pack",
    tagline: "12 tactile wooden & felt tokens for car rides, meals, and bedtime.",
    category: "Accessory",
    price: 38,
    inStock: true,
    finish: "Natural Beech & Sky",
    accentHex: "#60A5FA",
    description:
      "Tap any token onto your Razzle Pebble to launch a curated creative technique—from 'Two-Minute Silly Mystery' to 'Gratitude Echo'—or rewrite the tokens anytime with your own family prompts.",
    highlights: [
      "12 laser-etched NFC prompt tokens",
      "Rewritable via the open-source Razzle App",
      "Travel-ready organic cotton pouch",
    ],
    specs: {
      battery: "Passive NFC (no battery)",
      connectivity: "NTAG215 open standard",
      license: "CC-BY-SA Prompt Library",
    },
  },
  {
    id: "charging-cradle",
    slug: "velvet-charging-cradle",
    name: "Stoneware Charging Cradle",
    tagline: "Weighted bedside & entryway dock with ambient nightlight glow.",
    category: "Accessory",
    price: 45,
    inStock: true,
    finish: "Matte Porcelain",
    accentHex: "#1D4ED8",
    description:
      "Turns your Razzle Pebble into a serene bedside beacon while it charges. Pogo-pin magnetic alignment means even small hands can dock it effortlessly.",
    highlights: [
      "Weighted ceramic-composite base",
      "Magnetic pogo-pin snap alignment",
      "Warm 2200K diffused ring nightlight",
    ],
    specs: {
      battery: "USB-C 15W pass-through",
      connectivity: "Magnetic Pogo Pins",
      license: "Open CAD Enclosure Files",
    },
  },
  {
    id: "field-sleeve",
    slug: "merino-field-sleeve",
    name: "Merino Felt Field Sleeve",
    tagline: "Soft, weather-resistant carry sleeve for strollers and backpacks.",
    category: "Accessory",
    price: 29,
    inStock: true,
    finish: "Heather Slate Blue",
    accentHex: "#1E40AF",
    description:
      "Cut from 3mm German merino wool felt with an anodized aluminum carabiner clip. Cushions your Pebble on hikes, playground trips, and family flights.",
    highlights: [
      "100% biodegradable merino wool felt",
      "Acoustic-transparent weave—talk through it",
      "Quick-clip stroller & backpack loop",
    ],
    specs: {
      battery: "N/A",
      connectivity: "Pass-through acoustic mesh",
      license: "Open Pattern",
    },
  },
];
