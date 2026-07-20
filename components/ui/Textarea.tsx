import { forwardRef, type TextareaHTMLAttributes } from "react";

import { cn } from "@/utils/cn";

export interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  label?: string;
  error?: string;
  hint?: string;
  requiredIndicator?: boolean;
}

export const Textarea = forwardRef<HTMLTextAreaElement, TextareaProps>(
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
      rows = 4,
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
        <textarea
          ref={ref}
          id={inputId}
          rows={rows}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? `${inputId}-error` : hint ? `${inputId}-hint` : undefined}
          className={cn(
            "w-full resize-y rounded-[var(--radius-input)] border bg-white px-4 py-3 text-base text-heading transition-ui",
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

Textarea.displayName = "Textarea";
