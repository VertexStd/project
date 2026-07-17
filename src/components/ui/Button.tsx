"use client";

import Link from "next/link";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";
import { cn } from "@/lib/utils";

type Variant = "primary" | "secondary" | "ghost" | "gold" | "dark";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  primary:
    "bg-espresso text-cream hover:bg-cocoa focus-visible:bg-cocoa border border-espresso",
  secondary:
    "bg-transparent text-espresso border border-espresso/25 hover:border-espresso hover:bg-espresso/[0.03]",
  ghost:
    "bg-transparent text-espresso hover:bg-espresso/[0.05] border border-transparent",
  gold: "gradient-gold text-espresso border border-transparent hover:brightness-105 shadow-soft",
  dark: "bg-espresso text-cream hover:bg-black border border-espresso",
};

const SIZES: Record<Size, string> = {
  sm: "h-9 px-4 text-[0.7rem]",
  md: "h-12 px-7 text-[0.75rem]",
  lg: "h-14 px-9 text-[0.8rem]",
};

interface BaseProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  fullWidth?: boolean;
}

const baseClass =
  "inline-flex items-center justify-center gap-2 rounded-full font-sans uppercase tracking-[0.18em] transition-all duration-500 ease-[cubic-bezier(0.22,1,0.36,1)] disabled:cursor-not-allowed disabled:opacity-50";

type ButtonAsButton = BaseProps &
  ButtonHTMLAttributes<HTMLButtonElement> & { href?: undefined };

type ButtonAsLink = BaseProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

export type ButtonProps = ButtonAsButton | ButtonAsLink;

/** Polymorphic luxury button — renders as a link when `href` is provided. */
export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  function Button(props, ref) {
    const {
      variant = "primary",
      size = "md",
      className,
      children,
      fullWidth,
    } = props;

    const classes = cn(
      baseClass,
      VARIANTS[variant],
      SIZES[size],
      fullWidth && "w-full",
      className,
    );

    if ("href" in props && props.href) {
      const { href, target, rel, onClick } = props;
      return (
        <Link
          href={href}
          target={target}
          rel={rel}
          onClick={onClick}
          className={classes}
        >
          {children}
        </Link>
      );
    }

    const {
      type = "button",
      variant: _v,
      size: _s,
      className: _c,
      children: _ch,
      fullWidth: _fw,
      ...rest
    } = props as ButtonAsButton;
    return (
      <button ref={ref} type={type} className={classes} {...rest}>
        {children}
      </button>
    );
  },
);
