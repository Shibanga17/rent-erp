const API_URL =
  process.env.NEXT_PUBLIC_API_URL!;

export async function api<T>(
  endpoint: string,
  options: RequestInit = {},
): Promise<T> {
  const token =
    typeof window !== 'undefined'
      ? localStorage.getItem('access_token') ??
        localStorage.getItem('token')
      : null;

  const isFormData =
    options.body instanceof FormData;

  const headers = new Headers(
    options.headers,
  );

  if (!isFormData) {
    headers.set(
      'Content-Type',
      'application/json',
    );
  }

  if (token) {
    headers.set(
      'Authorization',
      `Bearer ${token}`,
    );
  }

  const response = await fetch(
    `${API_URL}${endpoint}`,
    {
      ...options,
      headers,
    },
  );

  const text =
    await response.text();

  let data: any = null;

  if (text.trim()) {
    try {
      data = JSON.parse(text);
    } catch {
      if (!response.ok) {
        throw new Error(
          `Request failed (${response.status} ${response.statusText})`,
        );
      }

      throw new Error(
        'Server returned invalid JSON.',
      );
    }
  }

  if (!response.ok) {
    const message =
      data?.message ||
      data?.error ||
      `Request failed (${response.status} ${response.statusText})`;

    throw new Error(
      Array.isArray(message)
        ? message.join(', ')
        : String(message),
    );
  }

  return data as T;
}