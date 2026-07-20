import Link from "next/link";
import { forwardRef, type ButtonHTMLAttributes, type ReactNode } from "react";

import { cn } from "@/utils/cn";

export type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
export type ButtonSize = "sm" | "md" | "lg";

type CommonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  isLoading?: boolean;
  leftIcon?: ReactNode;
  rightIcon?: ReactNode;
  fullWidth?: boolean;
  className?: string;
  children: ReactNode;
};

export type ButtonProps = CommonProps &
  Omit<ButtonHTMLAttributes<HTMLButtonElement>, "children" | "className"> & {
    href?: undefined;
  };

export type ButtonLinkProps = CommonProps & {
  href: string;
  target?: string;
  rel?: string;
  onClick?: () => void;
};

const variantStyles: Record<ButtonVariant, string> = {
  primary:
    "bg-primary text-white shadow-[0_10px_30px_rgba(238,86,11,0.35)] hover:-translate-y-1 hover:scale-[1.04] hover:bg-primary-hover hover:text-white hover:shadow-[0_16px_40px_rgba(238,86,11,0.48)] active:scale-[0.98] active:translate-y-0",
  secondary:
    "border-2 border-primary bg-transparent text-primary hover:-translate-y-1 hover:scale-[1.03] hover:bg-primary hover:text-white hover:shadow-glow active:scale-[0.98]",
  outline:
    "border-2 border-secondary bg-transparent text-secondary hover:-translate-y-1 hover:scale-[1.03] hover:bg-secondary hover:text-white hover:shadow-medium active:scale-[0.98]",
  ghost:
    "bg-transparent text-heading hover:-translate-y-0.5 hover:bg-section hover:text-heading active:scale-[0.98]",
};

const sizeStyles: Record<ButtonSize, string> = {
  sm: "min-h-11 px-5 text-sm",
  md: "min-h-[54px] px-8 text-base",
  lg: "min-h-14 px-10 text-base",
};

function buttonClasses({
  variant = "primary",
  size = "md",
  fullWidth,
  className,
}: Pick<CommonProps, "variant" | "size" | "fullWidth" | "className">) {
  return cn(
    "relative inline-flex items-center justify-center gap-2 overflow-hidden rounded-[var(--radius-button)] font-semibold",
    "transition-all duration-300 ease-out will-change-transform",
    "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2",
    "disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 disabled:hover:scale-100",
    variantStyles[variant],
    sizeStyles[size],
    fullWidth && "w-full",
    className,
  );
}

function ButtonContent({
  isLoading,
  leftIcon,
  rightIcon,
  children,
}: Pick<CommonProps, "isLoading" | "leftIcon" | "rightIcon" | "children">) {
  return (
    <>
      {isLoading ? (
        <span
          className="size-5 animate-spin rounded-full border-2 border-current border-r-transparent"
          aria-hidden
        />
      ) : (
        leftIcon
      )}
      <span className="relative z-10">{children}</span>
      {!isLoading && rightIcon}
    </>
  );
}

export const Button = forwardRef<HTMLButtonElement, ButtonProps>(
  (
    {
      className,
      variant = "primary",
      size = "md",
      isLoading = false,
      leftIcon,
      rightIcon,
      fullWidth,
      disabled,
      children,
      type = "button",
      ...props
    },
    ref,
  ) => {
    return (
      <button
        ref={ref}
        type={type}
        disabled={disabled || isLoading}
        className={buttonClasses({ variant, size, fullWidth, className })}
        {...props}
      >
        <ButtonContent isLoading={isLoading} leftIcon={leftIcon} rightIcon={rightIcon}>
          {children}
        </ButtonContent>
      </button>
    );
  },
);

Button.displayName = "Button";

export function ButtonLink({
  href,
  className,
  variant = "primary",
  size = "md",
  isLoading = false,
  leftIcon,
  rightIcon,
  fullWidth,
  children,
  target,
  rel,
  onClick,
}: ButtonLinkProps) {
  return (
    <Link
      href={href}
      target={target}
      rel={rel}
      onClick={onClick}
      className={buttonClasses({ variant, size, fullWidth, className })}
      aria-disabled={isLoading || undefined}
    >
      <ButtonContent isLoading={isLoading} leftIcon={leftIcon} rightIcon={rightIcon}>
        {children}
      </ButtonContent>
    </Link>
  );
}
