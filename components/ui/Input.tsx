import { forwardRef, type InputHTMLAttributes } from "react";

import { cn } from "@/utils/cn";

export interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  label?: string;
  error?: string;
  hint?: string;
  requiredIndicator?: boolean;
}

export const Input = forwardRef<HTMLInputElement, InputProps>(
  (
    {
      className,
      id,
      label,
      error,
      hint,
      requiredIndicator,
      required,
      disabled,
      ...props
    },
    ref,
  ) => {
    const inputId = id ?? props.name;

    return (
      <div className="flex w-full flex-col gap-2">
        {label ? (
          <label htmlFor={inputId} className="text-sm font-medium text-heading">
            {label}
            {(required || requiredIndicator) && (
              <span className="ml-1 text-error" aria-hidden>
                *
              </span>
            )}
          </label>
        ) : null}
        <input
          ref={ref}
          id={inputId}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
          className={cn(
            "min-h-12 w-full rounded-[var(--radius-input)] border bg-white px-4 text-base text-heading transition-ui",
            "placeholder:text-paragraph/70",
            "focus:border-primary focus:shadow-soft focus:outline-none",
            "disabled:cursor-not-allowed disabled:bg-section disabled:opacity-70",
            error ? "border-error" : "border-border",
            className,
          )}
          {...props}
        />
        {error ? (
          <p id={`${inputId}-error`} className="text-sm text-error" role="alert">
            {error}
          </p>
        ) : hint ? (
          <p id={`${inputId}-hint`} className="text-sm text-paragraph">
            {hint}
          </p>
        ) : null}
      </div>
    );
  },
);

Input.displayName = "Input";
