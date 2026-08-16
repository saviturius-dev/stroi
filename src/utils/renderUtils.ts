import React from 'react';

/**
 * Safely renders any value as a string or React element,
 * preventing 'Objects are not valid as a React child' errors.
 */
export function renderSafe(val: any): string {
  if (val === null || val === undefined) return '';
  if (typeof val === 'string') return val;
  if (typeof val === 'number' || typeof val === 'boolean') return String(val);
  if (Array.isArray(val)) {
    return val.map(renderSafe).filter(Boolean).join(', ');
  }
  if (typeof val === 'object') {
    return Object.entries(val)
      .map(([k, v]) => `${k}: ${typeof v === 'object' ? renderSafe(v) : v}`)
      .join('; ');
  }
  return String(val);
}
