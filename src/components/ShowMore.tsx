"use client";
import { useState } from "react";
import { cn } from "./ui/cn";

/** Обёртка сетки: на телефоне прячет часть карточек (класс max-sm:hidden у детей) до нажатия «Показать ещё». */
export function ShowMore({ hidden, className, children }: { hidden: number; className?: string; children: React.ReactNode }) {
  const [open, setOpen] = useState(false);
  return (
    <>
      <div data-open={open} className={cn("group", className)}>{children}</div>
      {!open && hidden > 0 && (
        <button type="button" onClick={() => setOpen(true)}
          className="mt-4 inline-flex min-h-11 w-full items-center justify-center border-2 border-pipe font-semibold text-pipe hover:bg-mint sm:hidden">
          Показать ещё {hidden}
        </button>
      )}
    </>
  );
}
