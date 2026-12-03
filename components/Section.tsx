
// ReactNode represents content that React can render.
import type { ReactNode } from "react";

// Define the properties every Section must receive.
interface SectionProps {
  id: string;
  title: string;
  children: ReactNode;
}

export default function Section({
  id,
  title,
  children,
}: SectionProps) {
  return (
    <section
      id={id}
      className="min-h-screen p-8 flex flex-col justify-center gap-6"
    >
      <h2 className="text-3xl font-bold">{title}</h2>

      {/* Render whatever content is passed to this section */}
      <div>{children}</div>
    </section>
  );
}
