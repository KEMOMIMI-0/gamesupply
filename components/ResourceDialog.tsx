import { useEffect, useRef, type CSSProperties } from "react";
import {
  ArrowUpRight,
  Check,
  Copy,
  Download,
  Heart,
  X,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";
import { ResourceGlyph } from "@/components/ResourceGlyph";
import { CATEGORY_MAP, formatUpdated, type Resource } from "@/data/resources";
import { cn } from "@/lib/utils";

interface ResourceDialogProps {
  resource: Resource | null;
  open: boolean;
  onOpenChange: (open: boolean) => void;
  favorite: boolean;
  onToggleFavorite: (id: string) => void;
  onCopyLink: (id: string) => void;
}

export function ResourceDialog({
  resource,
  open,
  onOpenChange,
  favorite,
  onToggleFavorite,
  onCopyLink,
}: ResourceDialogProps) {
  const bodyRef = useRef<HTMLDivElement>(null);
  const resourceId = resource?.id;

  useEffect(() => {
    bodyRef.current?.scrollTo({ top: 0 });
  }, [resourceId]);

  const category = resource ? CATEGORY_MAP[resource.category] : null;
  const isGuide = resource?.category === "guides";

  const infoRows = resource
    ? [
        { label: "版本", value: resource.version },
        { label: "大小 / 篇幅", value: resource.size },
        { label: "适用平台", value: resource.platform },
        { label: "授权方式", value: resource.license },
        { label: "最近更新", value: formatUpdated(resource.updated) },
        { label: "收录来源", value: resource.sourceLabel },
      ]
    : [];

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      {resource && category && (
        <DialogContent
          showCloseButton={false}
          className="dialog-surface flex max-h-[88dvh] w-full flex-col gap-0 overflow-hidden rounded-2xl p-0 shadow-2xl sm:max-w-2xl"
          style={{ "--accent-c": category.color } as CSSProperties}
        >
          <div
            aria-hidden="true"
            className="h-1.5 w-full shrink-0"
            style={{
              background: `linear-gradient(90deg, ${category.color}, color-mix(in srgb, ${category.color} 20%, transparent) 55%, transparent)`,
            }}
          />

          <div className="relative flex shrink-0 items-start gap-4 border-b border-border px-6 pt-6 pb-5 sm:px-8">
            <ResourceGlyph
              category={resource.category}
              size="lg"
              src={resource.cover}
            />
            <div className="min-w-0 flex-1 pr-9">
              <p className="text-xs text-muted-foreground">{resource.game}</p>
              <DialogTitle className="mt-2 text-xl leading-snug font-bold tracking-tight sm:text-2xl">
                {resource.name}
              </DialogTitle>
              <DialogDescription className="mt-1.5 text-sm leading-6 text-muted-foreground">
                {resource.pitch}
              </DialogDescription>
            </div>
            <DialogClose asChild>
              <button
                type="button"
                aria-label="关闭详情"
                className="absolute top-4 right-4 inline-flex size-9 items-center justify-center rounded-full border border-border bg-secondary text-muted-foreground outline-none transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 sm:top-5 sm:right-5"
              >
                <X className="size-4" aria-hidden="true" />
              </button>
            </DialogClose>
          </div>

          <div
            ref={bodyRef}
            className="min-h-0 flex-1 space-y-6 overflow-y-auto px-6 py-6 sm:px-8"
          >
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5 text-sm">
              <span className="text-muted-foreground">
                更新于 {formatUpdated(resource.updated)}
              </span>
              <span className="text-border" aria-hidden="true">
                /
              </span>
              <span className="text-muted-foreground">
                {isGuide ? "站内精编攻略" : `来源：${resource.sourceLabel}`}
              </span>
            </div>

            <div className="space-y-3">
              {resource.description.map((paragraph) => (
                <p
                  key={paragraph}
                  className="text-base leading-7 text-foreground/85"
                >
                  {paragraph}
                </p>
              ))}
            </div>

            <dl className="grid grid-cols-1 gap-px overflow-hidden rounded-xl border border-border bg-border sm:grid-cols-2">
              {infoRows.map((row) => (
                <div key={row.label} className="bg-card px-4 py-3">
                  <dt className="text-xs text-muted-foreground">{row.label}</dt>
                  <dd className="mt-1 text-sm leading-5 font-medium break-words">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="flex flex-wrap items-center gap-2">
              <span className="text-xs text-muted-foreground">标签</span>
              {resource.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-full border border-border bg-secondary px-2.5 py-0.5 text-xs text-muted-foreground"
                >
                  #{tag}
                </span>
              ))}
            </div>
          </div>

          <div className="flex shrink-0 flex-wrap items-center gap-2 border-t border-border bg-background/50 px-6 py-4 sm:px-8">
            {resource.sourceUrl ? (
              <>
                <Button
                  type="button"
                  variant="ghost"
                  size="lg"
                  onClick={() => onToggleFavorite(resource.id)}
                  aria-pressed={favorite}
                  className="fav-button h-10 rounded-lg border"
                >
                  <Heart
                    className={cn("size-4", favorite && "fill-current")}
                    aria-hidden="true"
                  />
                  {favorite ? "已收藏" : "收藏"}
                </Button>
                <Button
                  type="button"
                  variant="ghost"
                  size="lg"
                  onClick={() => onCopyLink(resource.id)}
                  className="h-10 rounded-lg text-muted-foreground hover:text-foreground"
                >
                  <Copy className="size-4" aria-hidden="true" />
                  复制链接
                </Button>
                <Button
                  asChild
                  size="lg"
                  className="h-10 rounded-lg px-5 font-semibold sm:ml-auto"
                >
                  <a
                    href={resource.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    前往来源
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </Button>
              </>
            ) : (
              <>
                <Button
                  type="button"
                  variant="ghost"
                  size="lg"
                  onClick={() => onCopyLink(resource.id)}
                  className="h-10 rounded-lg text-muted-foreground hover:text-foreground"
                >
                  <Copy className="size-4" aria-hidden="true" />
                  复制链接
                </Button>
                {resource.downloadUrl ? (
                  <>
                    <Button
                      type="button"
                      variant="ghost"
                      size="lg"
                      onClick={() => onToggleFavorite(resource.id)}
                      aria-pressed={favorite}
                      className="fav-button h-10 rounded-lg border"
                    >
                      <Heart
                        className={cn("size-4", favorite && "fill-current")}
                        aria-hidden="true"
                      />
                      {favorite ? "已收藏" : "收藏"}
                    </Button>
                    <Button
                      asChild
                      size="lg"
                      className="h-10 rounded-lg px-5 font-semibold sm:ml-auto"
                    >
                      <a
                        href={resource.downloadUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                      >
                        <Download className="size-4" aria-hidden="true" />
                        下载安装包
                      </a>
                    </Button>
                  </>
                ) : (
                  <Button
                    type="button"
                    size="lg"
                    onClick={() => onToggleFavorite(resource.id)}
                    aria-pressed={favorite}
                    className={cn(
                      "h-10 rounded-lg px-5 font-semibold sm:ml-auto",
                      favorite &&
                        "bg-secondary text-foreground hover:bg-secondary/80",
                    )}
                  >
                    {favorite ? (
                      <>
                        <Check className="size-4" aria-hidden="true" />
                        已收藏
                      </>
                    ) : (
                      <>
                        <Heart className="size-4" aria-hidden="true" />
                        {isGuide ? "收藏这篇攻略" : "收藏这个资源"}
                      </>
                    )}
                  </Button>
                )}
              </>
            )}
          </div>
        </DialogContent>
      )}
    </Dialog>
  );
}
