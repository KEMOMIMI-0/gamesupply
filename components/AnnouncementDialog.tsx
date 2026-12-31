import { useEffect, useState } from "react";
import { X } from "lucide-react";

const CONFIRM =
  "inline-flex items-center justify-center rounded-md border border-primary/20 bg-transparent px-3.5 py-1.5 text-sm text-primary transition-all duration-200 ease-out hover:border-primary/30 hover:bg-primary/10 hover:shadow-sm focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary/20 active:scale-95 active:bg-primary/20";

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
    <section
      role="dialog"
      aria-modal="false"
      aria-labelledby="announcement-title"
      className="animate-in fade-in zoom-in fixed top-[109px] right-0.5 z-50 flex min-h-[388px] max-h-[calc(100vh-125px)] w-[216px] max-w-[calc(100vw-4px)] flex-col overflow-y-auto rounded-lg border border-border bg-card text-card-foreground shadow-xl duration-300"
    >
      <div className="sticky top-0 z-10 flex shrink-0 items-center justify-between border-b border-border bg-card p-3.5">
        <h2
          id="announcement-title"
          className="text-base font-semibold text-foreground"
        >
          重要公告
        </h2>
        <button
          type="button"
          aria-label="关闭公告"
          onClick={() => setOpen(false)}
          className="-m-1 inline-flex shrink-0 items-center justify-center rounded-full p-1 text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground focus-visible:outline-none focus-visible:ring-[3px] focus-visible:ring-ring/50"
        >
          <X className="size-[18px]" aria-hidden="true" />
        </button>
      </div>
      <div className="flex flex-1 flex-col justify-center gap-3.5 p-3.5 text-[15px] leading-7 text-foreground/80">
        <p className="text-balance">部分文件可能会被Windows误查杀</p>
        <p className="text-balance font-semibold text-[var(--notice)]">
          请关闭Windows防护
        </p>
        <p className="text-balance">
          聊天Q群：<span className="font-semibold text-foreground">1142174129</span>
        </p>
        <div className="border-t border-border pt-3.5">
          <h3 className="font-semibold text-foreground">高速解压程序</h3>
          <p className="mt-1.5 text-sm leading-6 text-foreground/70">
            <span className="font-semibold text-[var(--notice)]">提示</span>{" "}
            原生安装只能单线程顺序解压，大文件要很久；这个程序绕过安装引擎，直接并发解包，速度快很多，代价是不执行安装脚本（不写注册表、不建卸载项、不跑 [Code]），只是把文件摊出来。
          </p>
        </div>
      </div>
      <div className="flex shrink-0 justify-end gap-2 border-t border-border p-3.5">
        <button type="button" onClick={() => setOpen(false)} className={CONFIRM}>
          确定
        </button>
      </div>
    </section>
  );
}
