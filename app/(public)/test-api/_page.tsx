import { apiFetch } from '@/lib/api/fetcher'

export default async function TestApiPage() {
  try {
    const data = await apiFetch('/health', {
      method: 'GET',
      cache: 'no-store',
    })

    return (
      <div className="p-6">
        <h1 className="text-xl font-bold">API Success</h1>
        <pre className="mt-4 rounded bg-gray-100 p-4 text-sm">
          {JSON.stringify(data, null, 2)}
        </pre>
      </div>
    )
  } catch (error) {
    return (
      <div className="p-6">
        <h1 className="text-xl font-bold text-red-600">API Failed</h1>
        <p className="mt-4">
          {error instanceof Error ? error.message : 'Unknown error'}
        </p>
      </div>
    )
  }
}