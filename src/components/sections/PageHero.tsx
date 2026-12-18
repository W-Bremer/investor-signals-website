import type { ReactNode } from "react";
export function PageHero({
  label,
  title,
  intro,
  children,
}: {
  label: string;
  title: ReactNode;
  intro?: ReactNode;
  children?: ReactNode;
}) {
  return (
    <section className="border-b border-navy/10">
      <div className="wrap inside-head">
        <p className="category">{label}</p>
        <h1 className="display">{title}</h1>
        {intro && <p className="prose-copy">{intro}</p>}
        {children && <div className="mt-10">{children}</div>}
      </div>
    </section>
  );
}
