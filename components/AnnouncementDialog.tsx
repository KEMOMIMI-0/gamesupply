import { useEffect, useState } from "react";
import { X } from "lucide-react";

const ERROR_TUTORIAL_URL =
  "https://www.114game.net/game_column/game_tutorial/error_tutorial/2.html";
const APP_URL = "https://www.114game.net/game/APP/";

const STRONG = "font-semibold text-foreground";
const ACTION =
  "inline-flex items-center justify-center rounded-md border bg-transparent px-4 py-2 text-base transition-all duration-200 ease-out hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 active:scale-95 active:bg-primary/20";

export function AnnouncementDialog({
  defaultOpen = true,
}: {
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  useEffect(() => {
    if (!open) return;
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape" && !event.defaultPrevented) setOpen(false);
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [open]);

  if (!open) return null;

  return (
    <div className="pointer-events-none fixed inset-0 z-50 flex items-start justify-end p-4">
      <section
        role="dialog"
        aria-modal="false"
        aria-labelledby="announcement-title"
        style={{ maxWidth: "min(300px, calc(100vw - 2rem))" }}
        className="animate-in fade-in zoom-in pointer-events-auto relative mx-4 max-h-[90vh] w-full overflow-y-auto rounded-lg border border-border bg-card text-card-foreground shadow-xl duration-300"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card p-4">
          <h2
            id="announcement-title"
            className="text-lg font-semibold text-foreground"
          >
            重要公告
          </h2>
          <button
            type="button"
            aria-label="关闭公告"
            onClick={() => setOpen(false)}
            className="-m-1 inline-flex shrink-0 items-center justify-center rounded-full p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
          >
            <X className="size-5" aria-hidden="true" />
          </button>
        </div>
        <div className="space-y-4 p-4 text-base leading-8 text-foreground/80">
          <p>
            本站所有资源<strong className={STRONG}>免费提供</strong>网盘链接
          </p>
          <p>
            建议使用手机保存资源，手机注册网盘
            <strong className={STRONG}>免费赠送大空间</strong>。
          </p>
          <p>
            本站资源解压密码均为：
            <strong className={STRONG}>mono</strong>或者
            <strong className={STRONG}>114game</strong>
          </p>
          <p>
            <a
              href={ERROR_TUTORIAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="text-foreground underline decoration-foreground/60 underline-offset-4 transition-colors hover:text-primary hover:decoration-primary"
            >
              点我查看游戏报错解决办法
            </a>
          </p>
          <p>安卓测试APP开放下载</p>
        </div>
        <div className="flex justify-end gap-2 border-t border-border p-4">
          <a
            href={APP_URL}
            target="_blank"
            rel="noopener noreferrer"
            onClick={() => setOpen(false)}
            className={`${ACTION} border-border text-muted-foreground no-underline hover:border-primary/20 hover:bg-primary/10 hover:text-primary`}
          >
            下载APP
          </a>
          <button
            type="button"
            onClick={() => setOpen(false)}
            className={`${ACTION} border-primary/20 text-primary hover:border-primary/30 hover:bg-primary/10`}
          >
            确定
          </button>
        </div>
      </section>
    </div>
  );
}
