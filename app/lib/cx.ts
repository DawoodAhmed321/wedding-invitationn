/** Joins class names, skipping the falsy ones. (Kept apart from utils.ts so server components can use it.) */
export function cx(...parts: Array<string | false | null | undefined>): string {
  return parts.filter(Boolean).join(" ");
}
