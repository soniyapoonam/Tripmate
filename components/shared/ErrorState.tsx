import { Button } from "@/components/ui/Button";
import { cn } from "@/utils/cn";

export interface ErrorStateProps {
  title?: string;
  message?: string;
  onRetry?: () => void;
  className?: string;
}

export function ErrorState({
  title = "Something went wrong",
  message = "We could not load this section. Please try again.",
  onRetry,
  className,
}: ErrorStateProps) {
  return (
    <div
      className={cn(
        "mx-auto flex max-w-md flex-col items-center gap-4 px-6 py-16 text-center",
        className,
      )}
      role="alert"
    >
      <h2 className="text-2xl font-semibold text-heading">{title}</h2>
      <p className="text-paragraph">{message}</p>
      {onRetry ? (
        <Button type="button" onClick={onRetry}>
          Try again
        </Button>
      ) : null}
    </div>
  );
}
