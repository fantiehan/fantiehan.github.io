import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

// Our class lists are additive. Check that invariant in development, keeping the
// full Tailwind conflict tables and their cache out of the reader's browser.
export function cn(...inputs: ClassValue[]) {
  const classes = clsx(inputs);
  if (import.meta.env.DEV && twMerge(classes) !== classes) {
    console.warn("Choose one utility per style in cn():", classes);
  }
  return classes;
}
