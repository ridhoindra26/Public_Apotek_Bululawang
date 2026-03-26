export type ResolveShortUrlResponse = {
  success?: boolean
  message?: string
  data?: {
    code?: string
    original_url?: string
    url?: string
  }
  original_url?: string
  url?: string
}