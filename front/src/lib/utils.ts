import { type ClassValue, clsx } from 'clsx'

/**
 * Merge Tailwind CSS classes with clsx.
 * Install clsx: npm install clsx
 * Optionally add tailwind-merge for deduplication: npm install tailwind-merge
 */
export function cn(...inputs: ClassValue[]) {
  return clsx(inputs)
}
