export function track(event, props = {}) {
  const payload = { name: event, data: props };

  if (import.meta.env.DEV) {
    console.info('[analytics]', event, props);
    return;
  }

  try {
    if (typeof window !== 'undefined' && typeof window.va === 'function') {
      window.va('event', payload);
    }
  } catch {
    // Analytics must never interrupt a portfolio interaction.
  }
}
