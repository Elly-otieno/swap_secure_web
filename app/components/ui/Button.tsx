"use client";

import { ReactNode, useState } from "react";
import { useRouter } from "next/navigation";

interface ButtonProps {
  children: ReactNode;
  onClick?: () => Promise<void> | void;
  href?: string;
  className?: string;
  variant?: "primary" | "outline";
  loading?: boolean;
  disabled?: boolean;
}

export default function Button({
  children,
  onClick,
  href,
  className = "",
  variant = "primary",
  loading = false,
  disabled = false,
}: ButtonProps) {
  const router = useRouter();
  const [internalLoading, setInternalLoading] = useState(false);

  const isDisabled = disabled || loading || internalLoading;

  const variants = {
    primary:
      "bg-[#30B54A] text-white hover:bg-[#28a443] shadow-md border-transparent",
    outline:
      "bg-transparent border-2 border-primary text-primary hover:bg-gray-50 shadow-none",
  };

  const baseStyles = `
    w-full font-bold py-3.5 rounded-lg text-base
    transition-all border
    active:scale-[0.97]
    disabled:opacity-60 disabled:cursor-not-allowed disabled:active:scale-100
    ${variants[variant]} ${className}
  `;

  async function handleClick() {
    if (isDisabled) return;

    // Prevent double clicks
    if (onClick) {
      try {
        setInternalLoading(true);
        await onClick();
      } finally {
        setInternalLoading(false);
      }
    }

    if (href && !href.startsWith("tel:") && !href.startsWith("mailto:") && !href.startsWith("http")) {
      router.push(href);
    }
  }

  // External links (tel, mailto, http)
  if (href && (href.startsWith("tel:") || href.startsWith("mailto:") || href.startsWith("http"))) {
    return (
      <a href={href} className={baseStyles}>
        {children}
      </a>
    );
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={isDisabled}
      className={baseStyles}
    >
      {(loading || internalLoading) ? (
        <span className="flex items-center justify-center gap-2">
          <span className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin" />
          Processing...
        </span>
      ) : (
        children
      )}
    </button>
  );
}
