export async function isStillFresh(
  url: string,
  etag: string,
  fetchFn: typeof fetch = fetch,
): Promise<boolean> {
  const response = await fetchFn(url, { headers: { "If-None-Match": etag } });
  return response.status === 304;
}
