import type { ReactNode } from "react";

interface RevealSectionProps {
  children: ReactNode;
  className?: string;
  delay?: number;
}

function RevealSection({ children, className = "", delay = 0 }: RevealSectionProps) {
  void delay;
  return <div className={className}>{children}</div>;
}

export default RevealSection;
