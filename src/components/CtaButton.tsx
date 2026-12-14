import type { AnchorHTMLAttributes, ReactNode } from "react";
import { ArrowRightIcon, ArrowUpRightIcon } from "@heroicons/react/24/outline";

type CtaButtonProps = {
  href: string;
  children: ReactNode;
  variant?: "primary" | "secondary" | "link";
  external?: boolean;
  className?: string;
} & Pick<AnchorHTMLAttributes<HTMLAnchorElement>, "onClick">;

const baseClasses =
  "group min-h-12 items-center gap-2 rounded-full px-6 text-sm font-semibold transition-colors duration-200 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 focus-visible:ring-offset-[var(--site-background)]";

const variantClasses = {
  primary: "primary-action bg-accent site-on-accent hover:bg-accent-dark",
  secondary:
    "border site-divider site-text-primary hover:border-accent/50 hover:bg-surface",
  link: "!min-h-11 !px-0 !rounded-md text-theme-accent underline-offset-4 hover:underline",
};

const CtaButton = ({
  href,
  children,
  variant = "primary",
  external = false,
  onClick,
  className = "",
}: CtaButtonProps) => (
  <a
    href={href}
    onClick={onClick}
    {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    className={`${baseClasses} ${variantClasses[variant]} ${className}`}
  >
    {children}

    {external ? (
      <ArrowUpRightIcon aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
    ) : (
      <ArrowRightIcon aria-hidden="true" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />
    )}
  </a>
);

export default CtaButton;
