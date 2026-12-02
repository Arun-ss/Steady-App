import { Disc3, Droplet, Droplets, FlaskConical, Leaf, Moon, Pill, SprayCan, type LucideIcon } from "lucide-react";
import type { Category, IconKey } from "@/types/routine";

const ICONS: Record<IconKey, LucideIcon> = {
  shampoo: Droplets, tonic: SprayCan, gummy: Pill, solution: FlaskConical,
  roller: Disc3, oil: Droplet, moon: Moon, leaf: Leaf,
};

const TONES: Record<Category, string> = {
  hair: "bg-mint text-forest",
  beard: "bg-[#F1E7D6] text-[#6B4F1D]",
  sleep: "bg-[#E3E8F2] text-[#2F3E63]",
};

export default function ProductIcon({ icon, category, size = 20 }: { icon: IconKey; category: Category; size?: number }) {
  const Icon = ICONS[icon];
  return (
    <span className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${TONES[category]}`} aria-hidden>
      <Icon size={size} strokeWidth={1.9} />
    </span>
  );
}
