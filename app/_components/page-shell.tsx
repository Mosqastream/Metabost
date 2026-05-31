import { ReactNode } from "react";
import { SiteHeader } from "./site-header";
import { SiteFooter } from "./site-footer";

export function PageShell({ children }: { children: ReactNode }) {
  return (
    <main className="page-shell">
      <div className="page-orb page-orb-left" />
      <div className="page-orb page-orb-right" />
      <div className="page-orb page-orb-top" />

      <div className="page-frame">
        <SiteHeader />
        {children}
        <SiteFooter />
      </div>
    </main>
  );
}
