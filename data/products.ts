import type { Kit, MilestoneStage, Product, Weekday } from "@/types/routine";

const ALL: Weekday[] = [0, 1, 2, 3, 4, 5, 6];

export const PRODUCTS: Product[] = [
  {
    id: "shampoo", name: "Anti-Hair Fall Shampoo", short: "Shampoo", category: "hair",
    icon: "shampoo", badge: "Alt. days", unit: "washes", packUnits: 16, consumable: true,
    step: { slot: "morning", days: [0, 2, 4, 6], unitsPerUse: 1,
      tip: "Massage into wet scalp for 2 min, rinse after 2–3 min" },
    why: "Cleans buildup that blocks follicles. Alternate days keeps your scalp balanced instead of stripped.",
  },
  {
    id: "tonic", name: "Hair Tonic", short: "Hair Tonic", category: "hair",
    icon: "tonic", badge: "Night", unit: "pumps", packUnits: 120, consumable: true,
    step: { slot: "night", days: ALL, unitsPerUse: 4,
      tip: "4 pumps on a dry scalp, massage lightly for 1 min" },
    why: "Works while you sleep, with no styling in the way. Nightly use is what builds the effect.",
  },
  {
    id: "biotin", name: "Biotin Hair Gummies", short: "Biotin", category: "hair",
    icon: "gummy", badge: "Morning", unit: "gummies", packUnits: 60, consumable: true,
    step: { slot: "morning", days: ALL, unitsPerUse: 2, tip: "2 gummies after breakfast" },
    why: "Supports hair from the inside. Levels build with daily use, so missed days slow it down.",
  },
  {
    id: "minoxidil", name: "Minoxidil 5% Topical Solution", short: "Minoxidil 5%", category: "hair",
    icon: "solution", badge: "Night", unit: "ml", packUnits: 60, consumable: true,
    pauseOnRollerNight: true,
    step: { slot: "night", days: ALL, unitsPerUse: 1,
      tip: "1 ml on dry scalp — do not wash for 4 hrs" },
    why: "It only works while you keep applying it. Stopping resets the clock, so consistency matters more than amount.",
  },
  {
    id: "derma-roller", name: "Derma Roller", short: "Derma Roller", category: "hair",
    icon: "roller", badge: "Tue & Fri", unit: "sessions", packUnits: 0, consumable: false,
    step: { slot: "weekly", days: [1, 4], unitsPerUse: 0,
      tip: "Roll gently in 4 directions for ~2 min on a clean scalp. Skip Minoxidil tonight." },
    why: "Twice a week is enough. More often irritates the scalp and slows you down. Minoxidil waits a night so it isn't driven in too deep.",
  },
  {
    id: "beard-oil", name: "Beard Growth Oil", short: "Beard Oil", category: "beard",
    icon: "oil", badge: "Night", unit: "ml", packUnits: 30, consumable: true,
    step: { slot: "night", days: ALL, unitsPerUse: 1,
      tip: "4–5 drops, massage into skin under the beard for 1 min" },
    why: "The massage wakes up the skin and the oil conditions it, so patches get the best chance to fill in.",
  },
  {
    id: "beard-gummies", name: "Beard Gummies", short: "Beard Gummies", category: "beard",
    icon: "gummy", badge: "Morning", unit: "gummies", packUnits: 60, consumable: true,
    step: { slot: "morning", days: ALL, unitsPerUse: 2, tip: "2 gummies after breakfast" },
    why: "Gives growth the nutrients it needs from the inside. It pairs with the oil outside.",
  },
  {
    id: "melatonin", name: "Melatonin Sleep Gummies", short: "Melatonin", category: "sleep",
    icon: "moon", badge: "Night", unit: "gummies", packUnits: 30, consumable: true,
    step: { slot: "night", days: ALL, unitsPerUse: 1, tip: "1 gummy about 30 min before bed" },
    why: "Better sleep helps hair, mood and recovery. A fixed bedtime teaches your body when to wind down.",
  },
  {
    id: "ashwagandha", name: "Ashwagandha Capsules", short: "Ashwagandha", category: "sleep",
    icon: "leaf", badge: "Morning", unit: "capsules", packUnits: 30, consumable: true,
    step: { slot: "morning", days: ALL, unitsPerUse: 1, tip: "1 capsule with breakfast and water" },
    why: "Helps your body handle daily stress. Its effect builds over weeks of steady use.",
  },
];

export const getProduct = (id: string): Product | undefined => PRODUCTS.find((p) => p.id === id);

export const KITS: Kit[] = [
  { id: "stage2", name: "Stage 2 Hair Fall Kit", tagline: "Shampoo + Hair Tonic + Biotin Gummies",
    productIds: ["shampoo", "tonic", "biotin"] },
  { id: "regrowth", name: "Advanced Regrowth Combo", tagline: "Minoxidil 5% + Derma Roller",
    productIds: ["minoxidil", "derma-roller"] },
  { id: "beard", name: "Beard Growth Duo", tagline: "Beard Growth Oil + Beard Gummies",
    productIds: ["beard-oil", "beard-gummies"] },
  { id: "rest", name: "Rest & Recovery Stack", tagline: "Melatonin Sleep Gummies + Ashwagandha",
    productIds: ["melatonin", "ashwagandha"] },
  { id: "custom", name: "Custom Mix", tagline: "Pick products one by one", productIds: [], custom: true },
];

export const MILESTONES: MilestoneStage[] = [
  {
    id: "adapt", weeks: [1, 2], phase: "adapt", title: "Adaptation",
    summary: "Your body is adjusting. The goal right now is the habit, not the mirror.",
    bullets: [
      "Attach each step to something you already do: coffee, brushing teeth, locking your phone.",
      "You will not see change yet. That is normal and expected.",
      "Missing one day is fine. Missing three in a row is where routines break.",
    ],
    notes: [
      { productIds: ["minoxidil", "tonic"], text: "Mild scalp dryness or itch can show up early. Apply on a fully dry scalp, and ask your doctor if it persists." },
      { productIds: ["biotin", "beard-gummies"], text: "Gummies work through steady daily levels. A one-a-day habit now pays off later." },
      { productIds: ["melatonin", "ashwagandha"], text: "Keep the same bedtime. Your sleep rhythm needs a few nights to settle." },
      { productIds: ["beard-oil"], text: "Start with fewer drops if the oil feels heavy, then build up." },
    ],
  },
  {
    id: "critical", weeks: [3, 4], phase: "critical", title: "The critical zone",
    summary: "This is when most people quit, and when the least is visible. Hold on through it.",
    bullets: [
      "Nothing looks different yet, and that is exactly why it feels pointless. It isn't.",
      "Shedding or plateau feelings here are a normal phase, not a sign it's failing.",
      "Log your week below so you can see trends the mirror hides.",
    ],
    notes: [
      { productIds: ["minoxidil"], text: "Temporary shedding is a sign old follicles are resetting for stronger growth. Do not quit now." },
      { productIds: ["biotin", "tonic", "shampoo"], text: "Internal biotin levels are stabilizing before external changes appear." },
      { productIds: ["derma-roller"], text: "Redness fades in a day or two. If irritation lasts, skip a session and ask your doctor." },
      { productIds: ["melatonin", "ashwagandha"], text: "Sleep and stress levels are stabilizing before you feel the difference." },
      { productIds: ["beard-oil", "beard-gummies"], text: "The skin under your beard is being conditioned first. Visible fill-in comes later." },
    ],
  },
  {
    id: "early", weeks: [5, 8], phase: "early", title: "Early signs",
    summary: "The first changes are small and easy to miss. This is where the work starts to show.",
    bullets: [
      "Fewer strands on your pillow and in the shower drain.",
      "Falling asleep faster and waking less groggy.",
      "Beard texture feels softer, with the first fine hairs in patches.",
    ],
    notes: [
      { productIds: ["minoxidil", "tonic", "shampoo", "biotin"], text: "Many people notice less hair in the shower and on the pillow around now. Results vary." },
      { productIds: ["melatonin", "ashwagandha"], text: "Sleep quality and morning energy often improve first." },
      { productIds: ["beard-oil", "beard-gummies"], text: "Beard hair often feels softer and less dry." },
    ],
  },
  {
    id: "visible", weeks: [9, 12], phase: "visible", title: "Visible results",
    summary: "Density and thickness start to be visible. Time to compare against where you began.",
    bullets: [
      "Take photos in the same light and angle as Week 1 and compare side by side.",
      "Keep going. Results continue to build past week 12 with steady use.",
      "Decide your next 60 days before your supply runs out.",
    ],
    notes: [
      { productIds: ["minoxidil", "tonic", "shampoo", "biotin", "derma-roller"], text: "Hairline and crown often look thicker. Compare to your Week 1 photos." },
      { productIds: ["beard-oil", "beard-gummies"], text: "Patches look denser and the beard is fuller along the jaw." },
      { productIds: ["melatonin", "ashwagandha"], text: "Sleep and mood are steadier. Check in on your weekly scores." },
    ],
  },
];
