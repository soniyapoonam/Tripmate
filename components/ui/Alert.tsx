import type { HTMLAttributes, ReactNode } from "react";
import { AlertCircle, CheckCircle2, Info, TriangleAlert } from "lucide-react";

import { cn } from "@/utils/cn";

export type AlertVariant = "info" | "success" | "warning" | "error";

export interface AlertProps extends HTMLAttributes<HTMLDivElement> {
  variant?: AlertVariant;
  title?: string;
  children: ReactNode;
}

const styles: Record<AlertVariant, string> = {
  info: "border-secondary/20 bg-secondary/5 text-secondary",
  success: "border-success/30 bg-success/5 text-success",
  warning: "border-warning/30 bg-warning/5 text-warning",
  error: "border-error/30 bg-error/5 text-error",
};

const icons: Record<AlertVariant, ReactNode> = {
  info: <Info className="size-5 shrink-0" aria-hidden />,
  success: <CheckCircle2 className="size-5 shrink-0" aria-hidden />,
  warning: <TriangleAlert className="size-5 shrink-0" aria-hidden />,
  error: <AlertCircle className="size-5 shrink-0" aria-hidden />,
};

export function Alert({
  className,
  variant = "info",
  title,
  children,
  ...props
}: AlertProps) {
  return (
    <div
      role="alert"
      className={cn(
        "flex gap-3 rounded-[var(--radius-card)] border p-4",
        styles[variant],
        className,
      )}
      {...props}
    >
      {icons[variant]}
      <div className="space-y-1">
        {title ? <p className="font-semibold text-heading">{title}</p> : null}
        <div className="text-sm text-paragraph">{children}</div>
      </div>
    </div>
  );
}
