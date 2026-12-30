import { useState } from "react";
import { X } from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogClose,
  DialogContent,
  DialogDescription,
  DialogTitle,
} from "@/components/ui/dialog";

export function AnnouncementDialog({
  defaultOpen = true,
}: {
  defaultOpen?: boolean;
}) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <Dialog open={open} onOpenChange={setOpen}>
      <DialogContent
        showCloseButton={false}
        className="dialog-surface gap-0 overflow-hidden rounded-2xl p-0 shadow-2xl sm:max-w-md"
      >
        <div className="flex items-center justify-between border-b border-border py-4 pr-4 pl-6">
          <DialogTitle className="text-xl font-bold tracking-tight">
            重要公告
          </DialogTitle>
          <DialogClose asChild>
            <button
              type="button"
              aria-label="关闭公告"
              className="inline-flex size-10 shrink-0 items-center justify-center rounded-full text-muted-foreground outline-none transition-colors hover:bg-secondary hover:text-foreground focus-visible:ring-[3px] focus-visible:ring-ring/50"
            >
              <X className="size-5" aria-hidden="true" />
            </button>
          </DialogClose>
        </div>
        <DialogDescription className="px-6 py-6 text-base leading-8 text-foreground/90 sm:text-lg">
          <span className="block">部分文件可能会被Windows误查杀</span>
          <span className="announcement-em mt-1 block font-semibold">
            请关闭Windows防护
          </span>
        </DialogDescription>
        <div className="flex items-center justify-end border-t border-border px-6 py-4">
          <DialogClose asChild>
            <Button
              type="button"
              variant="secondary"
              size="lg"
              className="h-10 min-w-24 rounded-lg border border-border px-6 font-medium"
            >
              确定
            </Button>
          </DialogClose>
        </div>
      </DialogContent>
    </Dialog>
  );
}
