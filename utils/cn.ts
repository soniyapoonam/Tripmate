import { twMerge } from "tailwind-merge";

/**
 * ClassName merger with Tailwind conflict resolution.
 * Later utilities win (e.g. hover:text-secondary overrides hover:text-white),
 * which keeps button hover contrast correct when variants are customized.
 */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return twMerge(classes.filter(Boolean).join(" "));
}
