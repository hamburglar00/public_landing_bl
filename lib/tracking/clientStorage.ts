export function buildTrackingStorageNamespace(pixelId: unknown, slug: unknown) {
  const normalizedPixelId =
    String(pixelId || '').trim().replace(/\D+/g, '') || 'no-pixel';
  const normalizedSlug = String(slug || '').trim() || 'landing';
  return `landing-builder:${normalizedPixelId}:${normalizedSlug}`;
}

export function buildTrackingStorageKey(namespace: string, key: string) {
  return `${namespace}:${key}`;
}

export function metaViewSessionKey(landingId: string) {
  return 'atrio-meta-view-session:' + landingId;
}

export function readMetaViewSessionForContact(landingId: string, fbc: string, eventId: string) {
  if (!fbc || !eventId) return undefined;
  try {
    const key = metaViewSessionKey(landingId);
    const storage = window.sessionStorage;
    const session = storage.getItem(key);
    if (!session || storage.getItem(key + ':source') !== fbc) return undefined;
    const firstContact = storage.getItem(key + ':contact');
    if (firstContact && firstContact !== eventId) return undefined;
    if (!firstContact) storage.setItem(key + ':contact', eventId);
    return session;
  } catch {
    return undefined;
  }
}
