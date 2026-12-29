import {
  AudioLines,
  Compass,
  Gamepad2,
  Palette,
  Puzzle,
  Wrench,
  type LucideIcon,
} from "lucide-react";

import { CATEGORY_MAP, type CategoryId } from "@/data/resources";
import { assetUrl, cn } from "@/lib/utils";

const CATEGORY_ICONS: Record<CategoryId, LucideIcon> = {
  tools: Wrench,
  mods: Puzzle,
  guides: Compass,
  art: Palette,
  audio: AudioLines,
  games: Gamepad2,
};

const GLYPH_SIZES = {
  sm: { box: "size-8 rounded-md", cover: "h-8 rounded-md", icon: "size-4" },
  md: { box: "size-11 rounded-lg", cover: "h-11 rounded-lg", icon: "size-5" },
  lg: {
    box: "size-14 rounded-xl sm:size-16",
    cover: "h-14 rounded-xl sm:h-16",
    icon: "size-7",
  },
};

export function ResourceGlyph({
  category,
  size = "md",
  className,
  src,
}: {
  category: CategoryId;
  size?: keyof typeof GLYPH_SIZES;
  className?: string;
  src?: string;
}) {
  const color = CATEGORY_MAP[category].color;
  const dims = GLYPH_SIZES[size];
  const Icon = CATEGORY_ICONS[category];

  if (src) {
    return (
      <img
        src={assetUrl(src)}
        alt=""
        draggable={false}
        loading="lazy"
        decoding="async"
        className={cn(
          "relative z-20 block max-w-full shrink-0 cursor-default select-none border object-contain",
          dims.cover,
          className,
        )}
        style={{
          borderColor: `color-mix(in srgb, ${color} 34%, transparent)`,
          backgroundColor: `color-mix(in srgb, ${color} 12%, transparent)`,
        }}
      />
    );
  }

  return (
    <span
      aria-hidden="true"
      className={cn(
        "relative inline-flex shrink-0 items-center justify-center border",
        dims.box,
        className,
      )}
      style={{
        color,
        backgroundColor: `color-mix(in srgb, ${color} 15%, transparent)`,
        borderColor: `color-mix(in srgb, ${color} 34%, transparent)`,
      }}
    >
      <Icon className={dims.icon} />
    </span>
  );
}
