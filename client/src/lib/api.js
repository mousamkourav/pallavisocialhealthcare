import { useEffect, useState } from "react";

export class ApiError extends Error {
  constructor(message, status, data) {
    super(message);
    this.status = status;
    this.data = data;
  }
}

export async function api(path, { method = "GET", body, headers } = {}) {
  const isForm = typeof FormData !== "undefined" && body instanceof FormData;
  const res = await fetch(`/api${path}`, {
    method,
    credentials: "same-origin",
    headers: body && !isForm ? { "content-type": "application/json", ...headers } : headers,
    body: body ? (isForm ? body : JSON.stringify(body)) : undefined,
  });
  const text = await res.text();
  let data = null;
  try {
    data = text ? JSON.parse(text) : null;
  } catch {
    data = { error: text };
  }
  if (res.status === 401 && path.startsWith("/admin")) window.dispatchEvent(new Event("admin:unauthorized"));
  if (!res.ok) throw new ApiError(data?.error || `Request failed (${res.status})`, res.status, data);
  return data;
}

const cache = new Map();

/** GET with an in-memory cache, so moving between pages feels instant. */
export function useApi(path) {
  const [state, setState] = useState(() => (path && cache.has(path) ? { data: cache.get(path), error: null, loading: false } : { data: null, error: null, loading: Boolean(path) }));

  useEffect(() => {
    if (!path) return;
    let live = true;
    if (cache.has(path)) setState({ data: cache.get(path), error: null, loading: false });
    else setState({ data: null, error: null, loading: true });
    api(path)
      .then((data) => {
        cache.set(path, data);
        if (live) setState({ data, error: null, loading: false });
      })
      .catch((error) => live && setState((s) => ({ data: s.data, error, loading: false })));
    return () => {
      live = false;
    };
  }, [path]);

  return state;
}

export function clearApiCache() {
  cache.clear();
}
