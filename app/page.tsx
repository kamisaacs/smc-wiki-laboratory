'use client';

import { useState } from 'react';

export default function Home() {
  const [response, setResponse] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function testApi() {
    setLoading(true);
    setError(null);
    setResponse(null);

    try {
      const res = await fetch(`${process.env.NEXT_PUBLIC_API_URL}`, {
        method: 'GET',
        headers: {
          'x-api-key': process.env.NEXT_PUBLIC_API_KEY as string,
        },
      });

      // Read body as JSON if possible, otherwise text
      const contentType = res.headers.get('content-type') || '';
      const body = contentType.includes('application/json')
        ? JSON.stringify(await res.json(), null, 2)
        : await res.text();

      if (!res.ok) {
        setError(`HTTP ${res.status} ${res.statusText}`);
        setResponse(body || null);
        return;
      }

      setResponse(body || '(no body)');
    } catch (e: any) {
      setError(e?.message || 'Request failed');
    } finally {
      setLoading(false);
    }
  }

  return (
    <main className="p-6 space-y-4">
      <h1 className="text-4xl font-bold">SMC Wiki</h1>

      <button
        onClick={testApi}
        className="px-4 py-2 rounded bg-blue-600 text-white"
      >
        Test Backend
      </button>

      {loading && <p>Loading…</p>}
      {error && <p className="text-red-600">Error: {error}</p>}
      {response && (
        <pre className="p-4 bg-gray-100 rounded text-black overflow-auto">
          {response}
        </pre>
      )}
    </main>
  );
}
