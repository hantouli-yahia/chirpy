import type { ReactNode } from "react";
import "./Layout.css";

interface LayoutProps {
  header: ReactNode;
  sidebar?: ReactNode;
  children: ReactNode;
}

export function Layout({ header, sidebar, children }: LayoutProps) {
  return (
    <div className="layout">
      <div className="layout__header">{header}</div>
      <div className={sidebar ? "layout__body" : "layout__body layout__body--single"}>
        <main className="layout__main">{children}</main>
        {sidebar && (
          <aside className="layout__sidebar" aria-label="Suggestions">
            {sidebar}
          </aside>
        )}
      </div>
    </div>
  );
}
