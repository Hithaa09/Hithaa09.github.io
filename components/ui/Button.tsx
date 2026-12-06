import type { ComponentPropsWithoutRef, ReactNode } from "react";

type Variant = "outline" | "solid";
type Size = "sm" | "md" | "lg";

const VARIANTS: Record<Variant, string> = {
  outline:
    "bg-light-surface-container text-light-on-surface hover:bg-ink-black hover:text-on-ink-black",
  solid: "bg-ink-black text-on-ink-black hover:bg-light-primary",
};

const SIZES: Record<Size, string> = {
  sm: "px-4 py-1.5",
  md: "px-4 py-2",
  lg: "px-6 py-3",
};

const BASE =
  "inline-flex items-center justify-center gap-2 border border-light-outline font-body text-body-sm transition-colors duration-120 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-light-primary disabled:opacity-60 disabled:cursor-not-allowed";

type CommonProps = {
  variant?: Variant;
  size?: Size;
  children: ReactNode;
  className?: string;
};

type ButtonProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"button">, keyof CommonProps> & { href?: undefined };
type AnchorProps = CommonProps &
  Omit<ComponentPropsWithoutRef<"a">, keyof CommonProps> & { href: string };

export default function Button(props: ButtonProps | AnchorProps) {
  const { variant = "outline", size = "md", className = "", children } = props;
  const classes = `${BASE} ${VARIANTS[variant]} ${SIZES[size]} ${className}`.trim();

  if (props.href !== undefined) {
    const { variant: _v, size: _s, className: _c, children: _ch, ...anchor } = props;
    return (
      <a {...anchor} className={classes}>
        {children}
      </a>
    );
  }

  const { variant: _v, size: _s, className: _c, children: _ch, type, ...button } = props;
  return (
    <button {...button} type={type ?? "button"} className={classes}>
      {children}
    </button>
  );
}
