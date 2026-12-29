import {
  useCallback,
  useEffect,
  useMemo,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import {
  ArrowRight,
  Download,
  Heart,
  Megaphone,
  PackageOpen,
  RotateCcw,
  Search,
  Shuffle,
  Sparkles,
  X,
} from "lucide-react";
import { toast } from "sonner";

import { ResourceCard } from "@/components/ResourceCard";
import { ResourceDialog } from "@/components/ResourceDialog";
import { ResourceGlyph } from "@/components/ResourceGlyph";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Toaster } from "@/components/ui/sonner";
import {
  CATEGORY_COUNTS,
  CATEGORY_MAP,
  FEATURED_RESOURCE,
  RESOURCES,
  RESOURCE_MAP,
  formatUpdated,
} from "@/data/resources";
import { useFavorites } from "@/hooks/use-favorites";
import { assetUrl, cn } from "@/lib/utils";

type SortKey = "name" | "lan";

const SORT_OPTIONS: { value: SortKey; label: string }[] = [
  { value: "name", label: "名称排序" },
  { value: "lan", label: "支持局域网联机" },
];

const SOURCE_SITE_COUNT = new Set(
  RESOURCES.flatMap((resource) => {
    if (!resource.sourceUrl) return [];
    try {
      return [new URL(resource.sourceUrl).hostname.replace(/^www\./, "")];
    } catch {
      return [resource.sourceUrl];
    }
  }),
).size;

function readInitialResourceId(): string | null {
  const id = new URLSearchParams(window.location.search).get("r");
  return id && RESOURCE_MAP.has(id) ? id : null;
}

function writeResourceToUrl(id: string | null) {
  const url = new URL(window.location.href);
  if (id) url.searchParams.set("r", id);
  else url.searchParams.delete("r");
  window.history.replaceState(null, "", url.toString());
}

async function copyText(text: string): Promise<boolean> {
  try {
    await navigator.clipboard.writeText(text);
    return true;
  } catch {
    try {
      const textarea = document.createElement("textarea");
      textarea.value = text;
      textarea.setAttribute("readonly", "");
      textarea.style.position = "fixed";
      textarea.style.opacity = "0";
      document.body.appendChild(textarea);
      textarea.select();
      const copied = document.execCommand("copy");
      textarea.remove();
      return copied;
    } catch {
      return false;
    }
  }
}

function prefersReducedMotion(): boolean {
  return window.matchMedia("(prefers-reduced-motion: reduce)").matches;
}

function LogoMark({ className }: { className?: string }) {
  return (
    <img
      src={assetUrl("/brand-icon.jpg")}
      alt=""
      aria-hidden="true"
      className={cn("shrink-0 rounded-[25%] object-cover", className)}
    />
  );
}

function EmptyState({
  icon,
  title,
  description,
  actionLabel,
  onAction,
}: {
  icon: ReactNode;
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}) {
  return (
    <div className="rise-in mt-5 flex flex-col items-center justify-center rounded-2xl border border-dashed border-border bg-card/60 px-6 py-16 text-center">
      <span className="inline-flex size-12 items-center justify-center rounded-full border border-border bg-secondary text-muted-foreground">
        {icon}
      </span>
      <h3 className="mt-4 text-lg font-semibold">{title}</h3>
      <p className="mt-1.5 max-w-sm text-sm leading-6 text-muted-foreground">
        {description}
      </p>
      {actionLabel && onAction && (
        <Button
          type="button"
          variant="secondary"
          size="sm"
          onClick={onAction}
          className="mt-5 h-9 rounded-full border border-border px-4"
        >
          {actionLabel}
        </Button>
      )}
    </div>
  );
}

export default function App() {
  const [query, setQuery] = useState("");
  const [sort, setSort] = useState<SortKey>("name");
  const [favoritesOnly, setFavoritesOnly] = useState(false);
  const [selectedId, setSelectedId] = useState<string | null>(() =>
    readInitialResourceId(),
  );
  const { favorites, isFavorite, toggleFavorite } = useFavorites();
  const searchRef = useRef<HTMLInputElement>(null);
  const catalogRef = useRef<HTMLElement>(null);

  const selectedResource = selectedId
    ? (RESOURCE_MAP.get(selectedId) ?? null)
    : null;

  const scrollToCatalog = useCallback(() => {
    catalogRef.current?.scrollIntoView({
      behavior: prefersReducedMotion() ? "auto" : "smooth",
      block: "start",
    });
  }, []);

  const openResource = useCallback((id: string) => {
    setSelectedId(id);
    writeResourceToUrl(id);
  }, []);

  const handleDialogOpenChange = useCallback((open: boolean) => {
    if (!open) {
      setSelectedId(null);
      writeResourceToUrl(null);
    }
  }, []);

  const handleToggleFavorite = useCallback(
    (id: string) => {
      const resource = RESOURCE_MAP.get(id);
      const wasFavorite = favorites.includes(id);
      toggleFavorite(id);
      if (wasFavorite) {
        toast("已取消收藏", { description: resource?.name });
      } else {
        toast.success("已收入收藏夹", {
          description: resource ? `${resource.name} 已加入收藏夹` : undefined,
        });
      }
    },
    [favorites, toggleFavorite],
  );

  const handleCopyLink = useCallback(async (id: string) => {
    const url = new URL(window.location.href);
    url.searchParams.set("r", id);
    url.hash = "";
    const copied = await copyText(url.toString());
    if (copied) {
      toast.success("链接已复制", {
        description: "打开链接会直接定位到这条资源的详情",
      });
    } else {
      toast.error("复制失败", {
        description: "请手动复制浏览器地址栏中的链接",
      });
    }
  }, []);

  const handleRandom = useCallback(() => {
    const pool = RESOURCES.filter((resource) => resource.id !== selectedId);
    const pick = pool[Math.floor(Math.random() * pool.length)];
    if (pick) openResource(pick.id);
  }, [openResource, selectedId]);

  const toggleFavoritesView = useCallback(() => {
    setFavoritesOnly((value) => !value);
    scrollToCatalog();
  }, [scrollToCatalog]);

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      if (event.key !== "/" || event.metaKey || event.ctrlKey || event.altKey) {
        return;
      }
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.isContentEditable)
      ) {
        return;
      }
      if (document.querySelector('[role="dialog"]')) return;
      event.preventDefault();
      searchRef.current?.focus();
    }
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const normalizedQuery = query.trim().toLowerCase();

  const filteredResources = useMemo(() => {
    const terms = normalizedQuery.split(/\s+/).filter(Boolean);
    const list = RESOURCES.filter((resource) => {
      if (favoritesOnly && !favorites.includes(resource.id)) return false;
      if (sort === "lan" && !resource.tags.includes("局域网")) return false;
      if (terms.length === 0) return true;
      const haystack = [
        resource.name,
        resource.game,
        resource.pitch,
        resource.sourceLabel,
        ...resource.tags,
        ...resource.highlights,
      ]
        .join(" ")
        .toLowerCase();
      return terms.every((term) => haystack.includes(term));
    });

    return [...list].sort((a, b) => a.name.localeCompare(b.name, "zh-Hans-CN"));
  }, [favorites, favoritesOnly, normalizedQuery, sort]);

  const activeLabels: string[] = [];
  if (favoritesOnly) activeLabels.push("仅看收藏");
  if (normalizedQuery) activeLabels.push(`关键词「${query.trim()}」`);
  const hasFilters = activeLabels.length > 0;
  const sortSummary = sort === "lan" ? "支持局域网联机" : "按名称排序";

  const clearFilters = useCallback(() => {
    setQuery("");
    setFavoritesOnly(false);
  }, []);

  const favoritesEmpty = favoritesOnly && favorites.length === 0;
  const gridKey = `${sort}|${favoritesOnly}|${normalizedQuery}`;

  const hasResources = RESOURCES.length > 0;
  const heroStats = [
    { value: RESOURCES.length, label: "个精选资源" },
    { value: SOURCE_SITE_COUNT, label: "个来源站点" },
    { value: CATEGORY_COUNTS.guides, label: "篇站内攻略" },
  ].filter((stat) => stat.value > 0);
  const featuredCategory = FEATURED_RESOURCE
    ? CATEGORY_MAP[FEATURED_RESOURCE.category]
    : null;

  return (
    <div className="flex min-h-dvh flex-col">
      <div role="note" aria-label="重要公告" className="announcement-bar">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-center gap-x-2.5 gap-y-1 px-4 py-2 text-center sm:px-6">
          <span className="announcement-tag inline-flex shrink-0 items-center gap-1.5 rounded-full border px-2 py-0.5 text-[11px] leading-4 font-semibold tracking-wide sm:text-xs sm:leading-5">
            <Megaphone className="size-3.5" aria-hidden="true" />
            重要公告
          </span>
          <p className="text-xs leading-5 text-foreground/85 sm:text-sm sm:leading-6">
            部分文件可能会被Windows误查杀{" "}
            <span className="announcement-em font-semibold whitespace-nowrap">
              请关闭Windows防护
            </span>
          </p>
        </div>
      </div>
      <header className="sticky top-0 z-40 border-b border-border bg-background/80 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-7xl items-center gap-3 px-4 sm:px-6">
          <a
            href={import.meta.env.BASE_URL}
            onClick={(event) => {
              event.preventDefault();
              window.scrollTo({
                top: 0,
                behavior: prefersReducedMotion() ? "auto" : "smooth",
              });
            }}
            className="flex shrink-0 items-center gap-2.5 rounded-lg outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <LogoMark className="size-8" />
            <span className="text-base font-bold tracking-tight">游戏资源站</span>
            <span className="hidden rounded-full border border-border bg-secondary px-2 py-0.5 font-mono text-[10px] tracking-[0.18em] text-muted-foreground uppercase sm:inline">
              Game Resources
            </span>
          </a>
          {hasResources && (
            <div className="ml-auto flex items-center gap-2">
              {RESOURCES.length > 1 && (
                <Button
                  type="button"
                  variant="secondary"
                  size="sm"
                  onClick={handleRandom}
                  aria-label="随机发现一个资源"
                  title="随机发现一个资源"
                  className="h-9 rounded-full border border-border px-3"
                >
                  <Shuffle className="size-4" aria-hidden="true" />
                  <span className="hidden sm:inline">随机发现</span>
                </Button>
              )}
              <button
                type="button"
                onClick={toggleFavoritesView}
                aria-pressed={favoritesOnly}
                className="fav-button inline-flex h-9 items-center gap-1.5 rounded-full border px-3 text-sm font-medium outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
              >
                <Heart
                  className={cn("size-4", favorites.length > 0 && "fill-current")}
                  aria-hidden="true"
                />
                收藏夹
                <span className="inline-flex min-w-5 items-center justify-center rounded-full bg-background/60 px-1.5 text-xs font-semibold tabular-nums">
                  {favorites.length}
                </span>
              </button>
            </div>
          )}
        </div>
      </header>

      <main className="flex-1">
        <section className="relative overflow-hidden border-b border-border">
          <div
            aria-hidden="true"
            className="bg-grid pointer-events-none absolute inset-0"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -top-40 right-[-8%] size-[460px] rounded-full bg-primary/10 blur-[130px]"
          />
          <div className="relative mx-auto max-w-7xl px-4 pt-10 pb-10 sm:px-6 sm:pt-14 lg:pb-14">
            <div
              className={cn(
                "grid items-center gap-10",
                FEATURED_RESOURCE &&
                  "lg:grid-cols-[minmax(0,1.05fr)_minmax(0,0.95fr)]",
              )}
            >
              <div>
                <p className="inline-flex items-center gap-2 rounded-full border border-border bg-secondary px-3 py-1 text-xs font-medium text-muted-foreground">
                  <Sparkles
                    className="size-3.5 text-primary"
                    aria-hidden="true"
                  />
                  人工整理的游戏资源索引
                </p>
                <h1 className="mt-5 text-3xl leading-[1.15] font-extrabold tracking-tight sm:text-4xl lg:text-5xl">
                  好用的游戏资源，
                  <br />
                  <span className="text-primary">一次配齐。</span>
                </h1>
                <p className="mt-4 max-w-xl text-base leading-7 text-balance text-muted-foreground sm:text-lg sm:leading-8">
                  把游戏资源，整理到一起，目前收录了 {RESOURCES.length}{" "}
                  个资源，正在整理补充中。
                </p>
                {hasResources && heroStats.length > 0 && (
                  <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-3 sm:gap-x-8">
                    {heroStats.map((stat) => (
                      <li
                        key={stat.label}
                        className="flex items-baseline gap-2 sm:border-l sm:border-border sm:pl-8 sm:first:border-l-0 sm:first:pl-0"
                      >
                        <span className="text-2xl font-bold tracking-tight tabular-nums">
                          {stat.value}
                        </span>
                        <span className="text-sm text-muted-foreground">
                          {stat.label}
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>

              {FEATURED_RESOURCE && featuredCategory && (
                <article
                  className="spotlight-card rise-in relative overflow-hidden rounded-2xl border p-6 sm:p-7"
                  style={
                    { "--accent-c": featuredCategory.color } as CSSProperties
                  }
                >
                  <div className="relative flex items-center gap-3">
                    <span className="inline-flex items-center gap-1.5 font-mono text-[11px] font-semibold tracking-[0.18em] text-muted-foreground uppercase">
                      <span
                        aria-hidden="true"
                        className="pulse-dot size-1.5 rounded-full"
                        style={{ backgroundColor: featuredCategory.color }}
                      />
                      本期精选
                    </span>
                  </div>
                  <div className="relative mt-5 flex items-center gap-4">
                    <ResourceGlyph
                      category={FEATURED_RESOURCE.category}
                      size="lg"
                      src={FEATURED_RESOURCE.cover}
                    />
                    <div className="min-w-0">
                      <h2 className="text-xl leading-tight font-bold tracking-tight sm:text-2xl">
                        {FEATURED_RESOURCE.name}
                      </h2>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {FEATURED_RESOURCE.game}
                      </p>
                    </div>
                  </div>
                  <p className="relative mt-4 text-sm leading-6 text-foreground/85 sm:text-base sm:leading-7">
                    {FEATURED_RESOURCE.pitch}
                  </p>
                  <div className="relative mt-4 flex flex-wrap gap-1.5">
                    {FEATURED_RESOURCE.tags.map((tag) => (
                      <span
                        key={tag}
                        className="rounded-full border border-border bg-background/40 px-2 py-0.5 text-xs text-muted-foreground"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                  <div className="relative mt-6 flex flex-wrap items-center justify-between gap-3">
                    <span className="inline-flex items-center gap-1.5 text-sm">
                      <span className="text-muted-foreground">
                        更新 {formatUpdated(FEATURED_RESOURCE.updated)}
                      </span>
                    </span>
                    <div className="flex flex-wrap items-center gap-2">
                      {FEATURED_RESOURCE.downloadUrl && (
                        <Button
                          asChild
                          variant="outline"
                          size="sm"
                          className="h-9 rounded-full px-4 font-semibold"
                        >
                          <a
                            href={FEATURED_RESOURCE.downloadUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                          >
                            <Download className="size-4" aria-hidden="true" />
                            下载安装包
                          </a>
                        </Button>
                      )}
                      <Button
                        type="button"
                        size="sm"
                        onClick={() =>
                          FEATURED_RESOURCE && openResource(FEATURED_RESOURCE.id)
                        }
                        className="h-9 rounded-full px-4 font-semibold"
                      >
                        查看详情
                        <ArrowRight className="size-4" aria-hidden="true" />
                      </Button>
                    </div>
                  </div>
                </article>
              )}
            </div>
          </div>
        </section>

        <section
          id="catalog"
          ref={catalogRef}
          className="mx-auto max-w-7xl scroll-mt-20 px-4 py-8 sm:px-6 sm:py-10"
        >
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-bold tracking-tight sm:text-xl">
              浏览资源
            </h2>
            {hasResources && (
              <p className="hidden items-center gap-1.5 text-sm text-muted-foreground sm:flex">
                按
                <kbd className="rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground">
                  /
                </kbd>
                快速搜索
              </p>
            )}
          </div>

          {!hasResources ? (
            <EmptyState
              icon={<PackageOpen className="size-5" aria-hidden="true" />}
              title="资源正在整理中"
              description="目前还没有收录资源，正在整理补充中，稍后再来看看。"
            />
          ) : (
            <>
              <div className="mt-5 flex flex-col gap-3 sm:flex-row sm:items-center">
                <div className="relative min-w-0 flex-1">
                  <Search
                    className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground"
                    aria-hidden="true"
                  />
                  <Input
                    ref={searchRef}
                    type="search"
                    value={query}
                    onChange={(event) => setQuery(event.target.value)}
                    placeholder="搜索资源、游戏或标签，例如：魔兽争霸、冰封王座"
                    aria-label="搜索资源"
                    className="h-11 w-full rounded-lg border-border bg-card pr-16 pl-10 text-base shadow-none placeholder:text-muted-foreground/75 focus-visible:border-primary focus-visible:ring-ring/30 md:text-sm [&::-webkit-search-cancel-button]:hidden"
                    onKeyDown={(event) => {
                      if (event.key === "Escape") {
                        if (query) {
                          setQuery("");
                          event.stopPropagation();
                        } else {
                          event.currentTarget.blur();
                        }
                      }
                    }}
                  />
                  {query ? (
                    <button
                      type="button"
                      onClick={() => {
                        setQuery("");
                        searchRef.current?.focus();
                      }}
                      aria-label="清空搜索"
                      className="absolute top-1/2 right-2.5 inline-flex size-7 -translate-y-1/2 items-center justify-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                    >
                      <X className="size-4" aria-hidden="true" />
                    </button>
                  ) : (
                    <kbd className="pointer-events-none absolute top-1/2 right-3 hidden -translate-y-1/2 rounded border border-border bg-secondary px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground sm:block">
                      /
                    </kbd>
                  )}
                </div>
                <Select
                  value={sort}
                  onValueChange={(value) => setSort(value as SortKey)}
                >
                  <SelectTrigger
                    aria-label="排序方式"
                    className="h-11 w-full rounded-lg border-border bg-card px-3.5 text-sm shadow-none focus-visible:border-primary sm:w-auto sm:min-w-36"
                  >
                    <SelectValue />
                  </SelectTrigger>
                  <SelectContent
                    align="end"
                    position="popper"
                    className="rounded-lg"
                  >
                    {SORT_OPTIONS.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-2 text-sm text-muted-foreground">
                <p aria-live="polite" className="tabular-nums">
                  共{" "}
                  <span className="font-semibold text-foreground">
                    {filteredResources.length}
                  </span>{" "}
                  个资源
                  {activeLabels.length > 0
                    ? ` · ${activeLabels.join(" · ")}`
                    : ` · ${sortSummary}`}
                </p>
                {hasFilters && (
                  <button
                    type="button"
                    onClick={clearFilters}
                    className="inline-flex items-center gap-1.5 rounded-full px-2 py-1 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50 focus-visible:outline-none"
                  >
                    <RotateCcw className="size-3.5" aria-hidden="true" />
                    清空筛选
                  </button>
                )}
              </div>

              {filteredResources.length > 0 ? (
                <div
                  key={gridKey}
                  className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3"
                >
                  {filteredResources.map((resource, index) => (
                    <ResourceCard
                      key={resource.id}
                      resource={resource}
                      index={index}
                      favorite={isFavorite(resource.id)}
                      onToggleFavorite={handleToggleFavorite}
                      onOpen={openResource}
                    />
                  ))}
                </div>
              ) : favoritesEmpty ? (
                <EmptyState
                  icon={<Heart className="size-5" aria-hidden="true" />}
                  title="收藏夹还是空的"
                  description="点击任意资源卡片右上角的心形按钮，把好用的资源收进来，之后可以在这里快速找到它们。"
                  actionLabel="去逛逛全部资源"
                  onAction={() => setFavoritesOnly(false)}
                />
              ) : (
                <EmptyState
                  icon={<Search className="size-5" aria-hidden="true" />}
                  title="没有找到匹配的资源"
                  description="换个关键词，或者清空当前筛选条件再试试。"
                  actionLabel="清空筛选条件"
                  onAction={clearFilters}
                />
              )}
            </>
          )}
        </section>
      </main>

      <footer className="border-t border-border">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 py-8 sm:flex-row sm:items-center sm:justify-between sm:gap-8 sm:px-6">
          <div className="flex items-center gap-2.5">
            <LogoMark className="size-6" />
            <span className="text-sm font-semibold">游戏资源站 · 游戏资源库</span>
          </div>
          <p className="max-w-2xl text-xs leading-5 text-muted-foreground sm:text-right">
            资源版权归原作者所有，本站仅做整理与索引；版本、价格与授权信息以来源页面为准。
          </p>
        </div>
      </footer>

      <ResourceDialog
        resource={selectedResource}
        open={selectedResource !== null}
        onOpenChange={handleDialogOpenChange}
        favorite={selectedResource ? isFavorite(selectedResource.id) : false}
        onToggleFavorite={handleToggleFavorite}
        onCopyLink={handleCopyLink}
      />

      <Toaster theme="dark" position="bottom-center" />
    </div>
  );
}
