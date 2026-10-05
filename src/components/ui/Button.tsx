import Link from "next/link";
import { cn } from "@/lib/utils";
import type { ButtonHTMLAttributes, ReactNode } from "react";

type Variant = "primary" | "cream" | "secondary" | "accent" | "outline" | "ghost";
type Size = "sm" | "md" | "lg";

const variantClasses: Record<Variant, string> = {
  primary: "btn-ember",
  // Cream fill for the hottest backdrops (`.surface-blaze`), where the
  // coral button would melt into the orange behind it.
  cream: "bg-background-soft text-primary-dark hover:bg-white hover:shadow-md",
  secondary: "bg-primary text-white hover:bg-primary-light hover:shadow-md",
  accent: "bg-accent text-white hover:bg-accent-light hover:shadow-md",
  // The outline variant sits on dark, image-backed panels, so it stays
  // white-on-transparent and fills in on hover rather than tinting.
  outline:
    "border border-white/60 text-white hover:bg-white hover:text-primary-dark hover:border-white",
  ghost: "text-primary hover:bg-primary/5",
};

const sizeClasses: Record<Size, string> = {
  sm: "px-5 py-2.5 text-[11px]",
  md: "px-7 py-3.5 text-[11px] sm:text-xs",
  lg: "px-9 py-4 text-xs sm:text-sm",
};

/**
 * Squared corners and wide letterspacing give the controls an editorial,
 * stamped feel rather than the softer pill shape. `active:scale-[0.98]`
 * still gives a tactile press confirmation — important on touch, where
 * there is no hover state to signal the tap registered. `motion-reduce:`
 * opt-outs keep this honest for reduced-motion users.
 */
const base =
  "inline-flex items-center justify-center gap-2 rounded-control font-semibold uppercase tracking-[0.16em] min-h-11 " +
  "transition-[color,background-color,border-color,box-shadow,transform] duration-300 ease-out-soft " +
  "hover:-translate-y-0.5 active:translate-y-0 active:scale-[0.98] " +
  "motion-reduce:hover:translate-y-0 motion-reduce:active:scale-100 " +
  "disabled:opacity-50 disabled:pointer-events-none disabled:hover:translate-y-0";

interface CommonProps {
  variant?: Variant;
  size?: Size;
  className?: string;
  children: ReactNode;
  icon?: ReactNode;
}

interface ButtonAsButton
  extends CommonProps,
    Omit<ButtonHTMLAttributes<HTMLButtonElement>, "className" | "children"> {
  href?: undefined;
}

interface ButtonAsLink extends CommonProps {
  href: string;
  target?: string;
  rel?: string;
  "aria-label"?: string;
}

type ButtonProps = ButtonAsButton | ButtonAsLink;

export default function Button(props: ButtonProps) {
  const {
    variant = "primary",
    size = "md",
    className,
    children,
    icon,
  } = props;

  const classes = cn(
    base,
    variantClasses[variant],
    sizeClasses[size],
    className ?? undefined
  );

  if ("href" in props && props.href) {
    const { href, target, rel } = props;
    return (
      <Link
        href={href}
        target={target}
        rel={rel}
        aria-label={props["aria-label"]}
        className={classes}
      >
        {children}
        {icon}
      </Link>
    );
  }

  const buttonProps = props as ButtonAsButton;
  return (
    <button {...buttonProps} className={classes}>
      {children}
      {icon}
    </button>
  );
}
