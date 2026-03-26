import { notFound, redirect } from 'next/navigation'
import { ApiError } from '@/lib/api/fetcher'
import { extractDestinationUrl, resolveShortUrl } from '@/features/shortlinks/api'

type PageProps = {
  params: Promise<{
    code: string
  }>
}

export default async function ShortCodePage({ params }: PageProps) {
  const { code } = await params

  try {
    const result = await resolveShortUrl(code)
    const destinationUrl = extractDestinationUrl(result)

    if (!destinationUrl) {
      notFound()
    }

    redirect(destinationUrl)
  } catch (error) {
    if (error instanceof ApiError) {
      if (error.status === 404) {
        notFound()
      }

      // bisa ditambah kalau dari Laravel 410 = expired
      if (error.status === 410) {
        notFound()
      }
    }

    throw error
  }
}