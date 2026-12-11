const KEY = "mboachop:last-vendor";

export function rememberVendor(id: string, storage = localStorage): void {
  try {
    storage.setItem(KEY, id);
  } catch {
    // storage full or blocked: the app still works, it just forgets
  }
}

export function lastVendor(storage = localStorage): string | undefined {
  try {
    return storage.getItem(KEY) ?? undefined;
  } catch {
    return undefined;
  }
}
