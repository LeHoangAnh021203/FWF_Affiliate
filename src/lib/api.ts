// API utility functions

export async function fetchAPI<T>(
  endpoint: string,
  options?: RequestInit
): Promise<T> {
  const baseURL = process.env.NEXT_PUBLIC_API_URL || '/api'
  
  const response = await fetch(`${baseURL}${endpoint}`, {
    headers: {
      'Content-Type': 'application/json',
      ...options?.headers,
    },
    ...options,
  })

  const data = await response.json()

  if (!response.ok) {
    // Try to get error message from response body
    const errorMessage = (data as { message?: string })?.message || response.statusText
    throw new Error(errorMessage)
  }

  return data
}

export async function postAPI<T>(
  endpoint: string,
  data: unknown
): Promise<T> {
  return fetchAPI<T>(endpoint, {
    method: 'POST',
    body: JSON.stringify(data),
  })
}

export async function putAPI<T>(
  endpoint: string,
  data: unknown
): Promise<T> {
  return fetchAPI<T>(endpoint, {
    method: 'PUT',
    body: JSON.stringify(data),
  })
}

export async function deleteAPI<T>(endpoint: string): Promise<T> {
  return fetchAPI<T>(endpoint, {
    method: 'DELETE',
  })
}

