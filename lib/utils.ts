type ClassValue = string | number | false | null | undefined;

/** Tiny class-name joiner. Keeps the bundle lean — no clsx/tailwind-merge needed here. */
export function cn(...classes: ClassValue[]): string {
  return classes.filter(Boolean).join(" ");
}
