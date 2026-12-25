export function getDateValue(item: {
  published_at?: string | null
  modified_at?: string | null
  created_at?: string | null
}): number {
  const raw = item.published_at || item.modified_at || item.created_at
  const time = raw ? Date.parse(raw) : NaN
  return Number.isNaN(time) ? 0 : time
}

export function imageUrl(imgixUrl: string, width: number, height: number): string {
  return `${imgixUrl}?w=${width}&h=${height}&fit=crop&auto=format,compress`
}

// Accepts a JSON array, a { items: [] } style object, or newline separated text
export function toList(value: unknown): string[] {
  if (typeof value === 'string') {
    return value.split('\n').map((line) => line.trim()).filter(Boolean)
  }
  if (Array.isArray(value)) {
    return value
      .map((item: unknown) => {
        if (typeof item === 'string') return item
        if (typeof item === 'object' && item !== null) return Object.values(item).join(' ')
        return String(item ?? '')
      })
      .filter(Boolean)
  }
  if (typeof value === 'object' && value !== null) {
    return Object.values(value).flatMap((entry) => toList(entry))
  }
  return []
}

export function toNumber(value: unknown): number | null {
  if (value === null || value === undefined || value === '') return null
  const parsed = Number(value)
  return Number.isFinite(parsed) ? parsed : null
}

export function getTotalTime(prep: unknown, cook: unknown): number | null {
  const prepTime = toNumber(prep)
  const cookTime = toNumber(cook)
  if (prepTime === null && cookTime === null) return null
  return (prepTime ?? 0) + (cookTime ?? 0)
}

export function formatMinutes(value: unknown): string {
  const minutes = toNumber(value)
  if (minutes === null) return 'N/A'
  if (minutes < 60) return `${minutes} min`
  const hours = Math.floor(minutes / 60)
  const rest = minutes % 60
  return rest ? `${hours} hr ${rest} min` : `${hours} hr`
}