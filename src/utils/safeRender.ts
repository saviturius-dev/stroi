export function safeText(val: any, fallback: string = ''): string {
  if (val === null || val === undefined) return fallback;
  if (typeof val === 'string') return val;
  if (typeof val === 'number' || typeof val === 'boolean') return String(val);
  if (Array.isArray(val)) {
    return val.map((item) => safeText(item)).filter(Boolean).join(', ');
  }
  if (typeof val === 'object') {
    if (val.action && typeof val.action === 'string') return val.action;
    if (val.action && typeof val.action === 'object') return safeText(val.action);
    if (val.epistemicAsymmetry || val.situationalReality) {
      return [safeText(val.epistemicAsymmetry), safeText(val.situationalReality)].filter(Boolean).join(' — ');
    }
    if (val.description) return safeText(val.description);
    if (val.summary) return safeText(val.summary);
    if (val.text) return safeText(val.text);
    if (val.content) return safeText(val.content);
    if (val.value) return safeText(val.value);
    if (val.name) return safeText(val.name);
    if (val.title) return safeText(val.title);
    if (val.message) return safeText(val.message);
    if (val.patchAction) return safeText(val.patchAction);
    if (val.updateSummary) return safeText(val.updateSummary);
    try {
      return Object.entries(val)
        .map(([k, v]) => `${k}: ${safeText(v)}`)
        .join('; ');
    } catch {
      return String(val);
    }
  }
  return String(val);
}

