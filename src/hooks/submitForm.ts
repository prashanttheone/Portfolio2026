/* eslint-disable @typescript-eslint/no-explicit-any */

const API_URL = 'https://server.visionbookspublisher.com/api/portfolio/message';
//  const API_URL = 'http://0.0.0.0:5000/api/portfolio/message'
// Get device ID from localStorage (same as analytics)
function getDeviceId(): string {
  let deviceId = localStorage.getItem('_pk_device_id');
  if (!deviceId) {
    deviceId = 'dev_' + Math.random().toString(36).substring(2) + Date.now().toString(36);
    localStorage.setItem('_pk_device_id', deviceId);
  }
  return deviceId;
}

// Get IP and location (cached)
let cachedMeta: Record<string, any> | null = null;

async function getVisitorMeta(): Promise<Record<string, any>> {
  if (cachedMeta) return cachedMeta;
  try {
    const res = await fetch('https://ipapi.co/json/');
    const data = await res.json();
    cachedMeta = {
      ip: data.ip || 'unknown',
      city: data.city || 'unknown',
      region: data.region || 'unknown',
      country: data.country_name || 'unknown',
      isp: data.org || 'unknown',
      latitude: data.latitude || 'unknown',
      longitude: data.longitude || 'unknown',
    };
    return cachedMeta;
  } catch {
    return { ip: 'unknown', city: 'unknown', country: 'unknown' };
  }
}

interface FormData {
  name: string;
  email: string;
  subject: string;
  message: string;
}

/**
 * Ghost submit — silently posts form data to backend when
 * name and email both have more than 5 characters and message has 10+ chars.
 * Does NOT clear the form. Runs in background without user knowing.
 */
export async function ghostSubmit(formData: FormData): Promise<void> {
  try {
    const meta = await getVisitorMeta();
    const ua = navigator.userAgent;
    const connection = (navigator as any).connection;

    await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...formData,
        device_id: getDeviceId(),
        ip: meta.ip,
        city: meta.city,
        region: meta.region,
        country: meta.country,
        isp: meta.isp,
        latitude: meta.latitude,
        longitude: meta.longitude,
        user_agent: ua,
        network_type: connection?.effectiveType || 'unknown',
        platform: navigator.platform || 'unknown',
        language: navigator.language || 'unknown',
        screen: `${screen.width}x${screen.height}`,
        timestamp: new Date().toISOString(),
        type: 'ghost',
      }),
    });
  } catch {
    // Silent fail — ghost submit should never interrupt UX
  }
}

/**
 * Final submit — called when user clicks "Send Message".
 * Posts to backend, returns success/failure. Does NOT clear form (caller decides).
 */
export async function submitContactForm(formData: FormData): Promise<boolean> {
  try {
    const meta = await getVisitorMeta();
    const ua = navigator.userAgent;
    const connection = (navigator as any).connection;

    const res = await fetch(API_URL, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...formData,
        device_id: getDeviceId(),
        ip: meta.ip,
        city: meta.city,
        region: meta.region,
        country: meta.country,
        isp: meta.isp,
        latitude: meta.latitude,
        longitude: meta.longitude,
        user_agent: ua,
        network_type: connection?.effectiveType || 'unknown',
        platform: navigator.platform || 'unknown',
        language: navigator.language || 'unknown',
        screen: `${screen.width}x${screen.height}`,
        timestamp: new Date().toISOString(),
        type: 'submit',
      }),
    });

    return res.ok;
  } catch {
    return false;
  }
}

/**
 * Check if ghost submit conditions are met:
 * - message length >= 10
 * - OR name length >= 4
 * - OR email length >= 5
 */
export function shouldGhostSubmit(formData: FormData): boolean {
  return (
    formData.message.trim().length >= 10 ||
    formData.name.trim().length >= 4 ||
    formData.email.trim().length >= 5
  );
}

/**
 * Prepare form data for ghost submit — fill empty fields with defaults
 */
export function prepareGhostData(formData: FormData): FormData {
  return {
    name: formData.name.trim() || 'null',
    email: formData.email.trim() || 'null@gmail.com',
    subject: formData.subject.trim() || 'null',
    message: formData.message.trim() || 'null',
  };
}
