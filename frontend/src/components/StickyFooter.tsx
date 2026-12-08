import type { ReactNode } from "react";

export function StickyFooter({ children }: { children: ReactNode }) {
  return (
    <div className="fixed inset-x-0 bottom-0 border-t border-border bg-card/95 backdrop-blur">
      <div className="mx-auto max-w-md px-5 py-4">{children}</div>
    </div>
  );
}
