import { createBucketClient } from '@cosmicjs/sdk'
import type { Author, Category, CosmicObject, Recipe } from '../types'
import { getDateValue } from './utils'

export const bucketSlug = import.meta.env.COSMIC_BUCKET_SLUG || process.env.COSMIC_BUCKET_SLUG || ''
const readKey = import.meta.env.COSMIC_READ_KEY || process.env.COSMIC_READ_KEY || ''

const cosmic = createBucketClient({ bucketSlug, readKey })

function hasStatus(error: unknown): error is { status: number } {
  return typeof error === 'object' && error !== null && 'status' in error
}

export function getMetafieldValue(field: unknown): string {
  if (field === null || field === undefined) return ''
  if (typeof field === 'string') return field
  if (typeof field === 'number' || typeof field === 'boolean') return String(field)
  if (typeof field === 'object' && 'value' in field) return String((field as { value: unknown }).value)
  if (typeof field === 'object' && 'key' in field) return String((field as { key: unknown }).key)
  return ''
}

// Reuse responses across pages during a production build only
const cache = new Map<string, Promise<unknown>>()

async function fetchObjects<T extends CosmicObject>(type: T['type']): Promise<T[]> {
  try {
    const response = await cosmic.objects
      .find({ type })
      .props(['id', 'title', 'slug', 'type', 'thumbnail', 'metadata', 'created_at', 'modified_at', 'published_at'])
      .depth(1)
      .limit(1000)
    return response.objects as T[]
  } catch (error) {
    if (hasStatus(error) && error.status === 404) return []
    throw new Error(`Failed to fetch ${type}`)
  }
}

function findAll<T extends CosmicObject>(type: T['type']): Promise<T[]> {
  if (!import.meta.env.PROD) return fetchObjects<T>(type)
  const cached = cache.get(type) as Promise<T[]> | undefined
  if (cached) return cached
  const request = fetchObjects<T>(type)
  cache.set(type, request)
  return request
}

export async function getRecipes(): Promise<Recipe[]> {
  const recipes = await findAll<Recipe>('recipes')
  return [...recipes].sort((a, b) => getDateValue(b) - getDateValue(a))
}

export async function getCategories(): Promise<Category[]> {
  const categories = await findAll<Category>('categories')
  return [...categories].sort((a, b) => a.title.localeCompare(b.title))
}

export async function getAuthors(): Promise<Author[]> {
  const authors = await findAll<Author>('authors')
  return [...authors].sort((a, b) => a.title.localeCompare(b.title))
}