export class ApiError extends Error {
  status: number
  body: unknown

  constructor(message: string, status: number, body: unknown = null) {
    super(message)
    this.name = 'ApiError'
    this.status = status
    this.body = body
  }
}

const BASE_URL = process.env.LARAVEL_API_BASE_URL

export async function apiFetch<T>(
  path: string,
  options: RequestInit = {}
): Promise<T> {
  if (!BASE_URL) {
    throw new Error('LARAVEL_API_BASE_URL is not defined')
  }

  const response = await fetch(`${BASE_URL}${path}`, {
    ...options,
    headers: {
      Accept: 'application/json',
      ...options.headers,
    },
    cache: 'no-store',
  })

  const contentType = response.headers.get('content-type')
  const isJson = contentType?.includes('application/json')

  let body: unknown = null

  try {
    body = isJson ? await response.json() : await response.text()
  } catch {
    body = null
  }

  if (!response.ok) {
    throw new ApiError(
      `API request failed: ${response.status} ${response.statusText}`,
      response.status,
      body
    )
  }

  return body as T
}