export interface CosmicObject {
  id: string
  slug: string
  title: string
  type: string
  thumbnail?: string
  created_at?: string
  modified_at?: string
  published_at?: string
}

export interface CosmicFile {
  url: string
  imgix_url: string
}

export interface Author extends CosmicObject {
  type: 'authors'
  metadata: {
    bio?: string
    avatar?: CosmicFile
  }
}

export interface Category extends CosmicObject {
  type: 'categories'
  metadata: {
    description?: string
  }
}

export interface Recipe extends CosmicObject {
  type: 'recipes'
  metadata: {
    description?: string
    ingredients?: unknown
    steps?: unknown
    prep_time?: number | string
    cook_time?: number | string
    servings?: number | string
    featured_image?: CosmicFile
    category?: Category
    author?: Author
  }
}