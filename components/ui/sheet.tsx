"use client";

import * as React from "react";
import { X } from "lucide-react";

import { cn } from "@/lib/utils";

type SheetContextValue = {
  open: boolean;
  setOpen: React.Dispatch<React.SetStateAction<boolean>>;
};

const SheetContext = React.createContext<SheetContextValue | null>(null);

function useSheetContext() {
  const context = React.useContext(SheetContext);

  if (!context) {
    throw new Error("Sheet components must be used within <Sheet />.");
  }

  return context;
}

function Sheet({
  children,
  open,
  onOpenChange,
}: {
  children: React.ReactNode;
  open?: boolean;
  onOpenChange?: (open: boolean) => void;
}) {
  const [uncontrolledOpen, setUncontrolledOpen] = React.useState(false);
  const isControlled = open !== undefined;
  const currentOpen = isControlled ? open : uncontrolledOpen;

  const setOpen = React.useCallback(
    (next: React.SetStateAction<boolean>) => {
      const value = typeof next === "function" ? next(currentOpen) : next;
      if (!isControlled) {
        setUncontrolledOpen(value);
      }
      onOpenChange?.(value);
    },
    [currentOpen, isControlled, onOpenChange],
  );

  return (
    <SheetContext.Provider value={{ open: currentOpen, setOpen }}>
      {children}
    </SheetContext.Provider>
  );
}

function SheetTrigger({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { setOpen } = useSheetContext();

  return (
    <button className={className} onClick={() => setOpen(true)} type="button">
      {children}
    </button>
  );
}

function SheetClose({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { setOpen } = useSheetContext();

  return (
    <button className={className} onClick={() => setOpen(false)} type="button">
      {children}
    </button>
  );
}

function SheetContent({
  children,
  className,
}: {
  children: React.ReactNode;
  className?: string;
}) {
  const { open, setOpen } = useSheetContext();

  React.useEffect(() => {
    if (!open) {
      return;
    }

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [open, setOpen]);

  if (!open) {
    return null;
  }

  return (
    <div className="fixed inset-0 z-[70] lg:hidden">
      <button
        aria-label="Fechar menu"
        className="absolute inset-0 bg-slate-950/75 backdrop-blur-sm"
        onClick={() => setOpen(false)}
        type="button"
      />
      <div
        className={cn(
          "absolute right-0 top-0 h-full w-[88vw] max-w-sm border-l border-white/10 bg-slate-950/95 p-6 shadow-2xl backdrop-blur-2xl",
          className,
        )}
      >
        <div className="mb-8 flex items-center justify-between">
          <span className="text-lg font-semibold tracking-[0.2em] text-white uppercase">
            Automix
          </span>
          <button
            aria-label="Fechar"
            className="rounded-full border border-white/10 p-2 text-slate-200 transition hover:border-cyan-300/40 hover:text-white"
            onClick={() => setOpen(false)}
            type="button"
          >
            <X className="size-5" />
          </button>
        </div>
        {children}
      </div>
    </div>
  );
}

export { Sheet, SheetClose, SheetContent, SheetTrigger };
