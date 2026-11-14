"use client";

import { Toast } from "@base-ui/react/toast";
import type { ReactNode } from "react";
import { useI18n } from "@/i18n/client";
import { cn } from "@/lib/cn";
import { Check, Close, Info, Warning } from "./icons";

export const useToast = Toast.useToastManager;

/**
 * Pass `type` to `toast.add()` to pick the icon: "success" or "error". Anything else is shown
 * as a neutral notice.
 */
const icons = {
  success: { Icon: Check, className: "bg-cobalt text-paper" },
  error: { Icon: Warning, className: "bg-error text-paper" },
  info: { Icon: Info, className: "bg-surface-strong text-cobalt" },
};

function ToastIcon({ type }: { type?: string }) {
  const { Icon, className } =
    icons[type === "success" || type === "error" ? type : "info"];
  return (
    <span
      aria-hidden
      className={cn(
        "flex size-8 shrink-0 items-center justify-center pixel-corners",
        className,
      )}
    >
      <Icon weight="bold" className="size-3.5" />
    </span>
  );
}

export function ToastProvider({ children }: { children: ReactNode }) {
  const { ui } = useI18n();

  return (
    <Toast.Provider>
      {children}
      <Toast.Portal>
        <Toast.Viewport
          aria-label={ui.notifications}
          className="fixed right-4 bottom-4 z-50 w-[calc(100vw-2rem)] sm:right-8 sm:bottom-8 sm:w-[24rem]"
        >
          <ToastList />
        </Toast.Viewport>
      </Toast.Portal>
    </Toast.Provider>
  );
}

function ToastList() {
  const { toasts } = Toast.useToastManager();
  const { ui } = useI18n();
  return toasts.map((toast) => (
    <Toast.Root
      key={toast.id}
      toast={toast}
      className="absolute right-0 bottom-0 w-full pixel-frame pixel-shadow text-ink [--pixel-fill:var(--color-paper)] [--pixel-line:var(--color-line)] transition-[transform,opacity] duration-300 ease-out-soft select-none data-ending-style:translate-y-4 data-ending-style:opacity-0 data-starting-style:translate-y-4 data-starting-style:opacity-0 motion-reduce:transition-none"
    >
      <Toast.Content className="flex items-start gap-3 p-4">
        <ToastIcon type={toast.type} />
        <div className="flex min-w-0 flex-1 flex-col gap-1 pt-1">
          <Toast.Title className="font-medium" />
          <Toast.Description className="text-sm text-ink-muted" />
        </div>
        <Toast.Close
          aria-label={ui.dismiss}
          className="-m-1 cursor-pointer rounded-sm p-1 text-ink-muted hover:text-ink"
        >
          <Close aria-hidden className="size-3.5" />
        </Toast.Close>
      </Toast.Content>
    </Toast.Root>
  ));
}
