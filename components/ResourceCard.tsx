import type { CSSProperties } from "react";
import { ArrowUpRight, Download, Heart } from "lucide-react";

import { ResourceGlyph } from "@/components/ResourceGlyph";
import { CATEGORY_MAP, formatUpdated, type Resource } from "@/data/resources";
import { cn } from "@/lib/utils";

interface ResourceCardProps {
  resource: Resource;
  favorite: boolean;
  onToggleFavorite: (id: string) => void;
  onOpen: (id: string) => void;
  index: number;
}

export function ResourceCard({
  resource,
  favorite,
  onToggleFavorite,
  onOpen,
  index,
}: ResourceCardProps) {
  const category = CATEGORY_MAP[resource.category];

  return (
    <article
      className="resource-card rise-in group relative flex flex-col rounded-xl border border-border bg-card p-5"
      style={
        {
          "--accent-c": category.color,
          "--stagger": Math.min(index, 9),
        } as CSSProperties
      }
    >
      <div className="flex items-start justify-between gap-3">
        <div className="flex min-w-0 items-center gap-3">
          <ResourceGlyph
            category={resource.category}
            src={resource.cover}
          />
          <p className="min-w-0 truncate text-sm text-muted-foreground">
            {resource.game}
          </p>
        </div>
        <button
          type="button"
          onClick={() => onToggleFavorite(resource.id)}
          aria-pressed={favorite}
          aria-label={
            favorite ? `取消收藏 ${resource.name}` : `收藏 ${resource.name}`
          }
          title={favorite ? "取消收藏" : "收藏"}
          className="fav-button relative z-10 inline-flex size-9 shrink-0 items-center justify-center rounded-full border outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <Heart
            className={cn("size-4", favorite && "fill-current")}
            aria-hidden="true"
          />
        </button>
      </div>

      <h3 className="mt-4 text-lg leading-snug font-semibold tracking-tight">
        <button
          type="button"
          data-card-link
          onClick={() => onOpen(resource.id)}
          className="text-left outline-none after:absolute after:inset-0 after:rounded-xl after:content-['']"
        >
          {resource.name}
        </button>
      </h3>

      <p className="mt-1.5 line-clamp-2 text-sm leading-6 text-muted-foreground">
        {resource.pitch}
      </p>

      <div className="mt-4 flex flex-wrap gap-1.5">
        {resource.tags.slice(0, 3).map((tag) => (
          <span
            key={tag}
            className="rounded-full border border-border bg-secondary px-2 py-0.5 text-xs text-muted-foreground"
          >
            #{tag}
          </span>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-between gap-3 border-t border-border pt-3.5 text-xs text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <span>更新 {formatUpdated(resource.updated)}</span>
        </span>
        <span className="flex items-center gap-3">
          {resource.downloadUrl && (
            <a
              href={resource.downloadUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`下载 ${resource.name}`}
              className="relative z-10 inline-flex items-center gap-1 rounded-sm outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <Download className="size-3.5" aria-hidden="true" />
              下载
            </a>
          )}
          <span className="inline-flex items-center gap-1 transition-colors group-hover:text-foreground">
            查看
            <ArrowUpRight className="size-3.5" aria-hidden="true" />
          </span>
        </span>
      </div>
    </article>
  );
}
