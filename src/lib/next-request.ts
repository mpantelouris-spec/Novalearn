/** Next.js 15 may pass `params` / `searchParams` as a Promise or a plain object depending on route mode. */
function isThenable(v: unknown): v is Promise<unknown> {
  return v != null && typeof (v as { then?: unknown }).then === "function";
}

export async function unwrapMaybePromise<T>(value: T | Promise<T> | undefined | null): Promise<T> {
  if (value === undefined || value === null) {
    return {} as T;
  }
  if (isThenable(value)) {
    return (await value) as T;
  }
  return value as T;
}
