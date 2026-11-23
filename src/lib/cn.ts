type ClassValue = string | boolean | number | bigint | null | undefined

export function cn(...values: ClassValue[]): string {
  return values.filter((value): value is string => typeof value === 'string' && value !== '').join(' ')
}
