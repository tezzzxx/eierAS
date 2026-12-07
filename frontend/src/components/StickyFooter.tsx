import type { ReactNode } from "react";

// Brukertest: neste steg skal alltid være synlig, så knappen ligger fast nederst.
// Sider som bruker denne må ha pb-28 på innholdet så ingenting skjules bak den.
export function StickyFooter({ children }: { children: ReactNode }) {
  return (
    <div className="fixed inset-x-0 bottom-0 border-t border-border bg-card/95 backdrop-blur">
      <div className="mx-auto max-w-md px-5 py-4">{children}</div>
    </div>
  );
}
