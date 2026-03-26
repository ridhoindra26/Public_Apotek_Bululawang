import { apiFetch } from '@/lib/api/fetcher'
import type { ResolveShortUrlResponse } from './types'

export async function resolveShortUrl(code: string) {
  return apiFetch<ResolveShortUrlResponse>(`/public/short-url/${code}`, {
    method: 'GET',
    cache: 'no-store',
  })
}

export function extractDestinationUrl(result: ResolveShortUrlResponse) {
  return (
    result?.data?.original_url ||
    result?.data?.url ||
    result?.original_url ||
    result?.url ||
    null
  )
}