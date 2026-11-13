"use client";

import { Toast } from "@base-ui/react/toast";
import type { ReactNode } from "react";
import { useI18n } from "@/i18n/client";
import { Close } from "./icons";

export const useToast = Toast.useToastManager;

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
      className="absolute right-0 bottom-0 w-full rounded-md border border-line bg-cream text-ink shadow-pop transition-[transform,opacity] duration-300 ease-out-soft select-none data-ending-style:translate-y-4 data-ending-style:opacity-0 data-starting-style:translate-y-4 data-starting-style:opacity-0 motion-reduce:transition-none"
    >
      <Toast.Content className="flex items-start gap-4 p-4">
        <span
          aria-hidden
          className="mt-1.5 size-2 shrink-0 rounded-full bg-cobalt"
        />
        <div className="flex min-w-0 flex-1 flex-col gap-1">
          <Toast.Title className="font-medium" />
          <Toast.Description className="text-sm text-ink-muted" />
        </div>
        <Toast.Close
          aria-label={ui.dismiss}
          className="-m-1 cursor-pointer rounded-sm p-1 text-ink-muted hover:text-ink"
        >
          <Close aria-hidden className="size-4" />
        </Toast.Close>
      </Toast.Content>
    </Toast.Root>
  ));
}
