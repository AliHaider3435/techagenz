import { Link } from "@tanstack/react-router";
import type { ReactNode } from "react";

interface BouncyButtonProps {
  children: ReactNode;
  className?: string;
  href?: string;
  onClick?: () => void;
  type?: "button" | "submit";
  target?: string;
  rel?: string;
}

function BouncyButton({
  children,
  className = "",
  href,
  onClick,
  type = "button",
  target,
  rel,
}: BouncyButtonProps) {
  if (href) {
    const isInternal = href.startsWith("/") && !href.startsWith("//");
    if (isInternal) {
      return (
        <Link
          to={href}
          target={target}
          rel={rel}
          className={`${className} transition-colors active:scale-[0.98]`}
        >
          {children}
        </Link>
      );
    }

    return (
      <a
        href={href}
        target={target}
        rel={rel}
        className={`${className} transition-colors active:scale-[0.98]`}
      >
        {children}
      </a>
    );
  }

  return (
    <button
      type={type}
      onClick={onClick}
      className={`${className} transition-colors active:scale-[0.98]`}
    >
      {children}
    </button>
  );
}

export default BouncyButton;
