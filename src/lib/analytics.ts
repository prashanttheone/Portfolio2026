/* eslint-disable @typescript-eslint/no-explicit-any */

// Google Analytics helper utilities
// Measurement ID: G-MNL0KMXHN5

declare global {
  interface Window {
    gtag: (...args: any[]) => void;
    dataLayer: any[];
  }
}

// Core gtag event sender
export function sendEvent(eventName: string, params: Record<string, any> = {}) {
  if (typeof window !== 'undefined' && window.gtag) {
    window.gtag('event', eventName, params);
  }
}

// ─── Device & Network Info ───────────────────────────────────────────────────

function getDeviceInfo() {
  const ua = navigator.userAgent;
  const isMobile = /Mobi|Android|iPhone|iPad/i.test(ua);
  const isTablet = /iPad|Tablet/i.test(ua);
  const platform = navigator.platform || 'unknown';
  const language = navigator.language || 'unknown';
  const screenRes = `${screen.width}x${screen.height}`;
  const viewportSize = `${window.innerWidth}x${window.innerHeight}`;
  const connection = (navigator as any).connection;

  return {
    device_type: isTablet ? 'tablet' : isMobile ? 'mobile' : 'desktop',
    platform,
    language,
    screen_resolution: screenRes,
    viewport_size: viewportSize,
    user_agent: ua,
    network_type: connection?.effectiveType || 'unknown',
    network_downlink: connection?.downlink || 'unknown',
  };
}

// Generate or retrieve a persistent device ID (fingerprint-like)
function getDeviceId(): string {
  let deviceId = localStorage.getItem('_pk_device_id');
  if (!deviceId) {
    deviceId = 'dev_' + Math.random().toString(36).substring(2) + Date.now().toString(36);
    localStorage.setItem('_pk_device_id', deviceId);
  }
  return deviceId;
}

// Fetch user IP and location via free API (no permission needed)
let cachedIpData: Record<string, any> | null = null;

async function getIpAndLocation(): Promise<Record<string, any>> {
  if (cachedIpData) return cachedIpData;
  try {
    const res = await fetch('https://ipapi.co/json/');
    const data = await res.json();
    cachedIpData = {
      ip: data.ip || 'unknown',
      city: data.city || 'unknown',
      region: data.region || 'unknown',
      country: data.country_name || 'unknown',
      isp: data.org || 'unknown',
      latitude: data.latitude || 'unknown',
      longitude: data.longitude || 'unknown',
      network_ip: data.ip || 'unknown',
    };
    return cachedIpData;
  } catch {
    return { ip: 'unknown', city: 'unknown', country: 'unknown' };
  }
}

// ─── Section View Tracking (IntersectionObserver) ────────────────────────────

const sectionTimers: Map<string, number> = new Map();
const sectionViewed: Set<string> = new Set();

function handleSectionVisible(sectionId: string) {
  if (!sectionTimers.has(sectionId)) {
    sectionTimers.set(sectionId, Date.now());
  }

  if (!sectionViewed.has(sectionId)) {
    sectionViewed.add(sectionId);
    sendEvent('section_view', {
      section_name: sectionId,
      device_id: getDeviceId(),
      ...getDeviceInfo(),
    });
  }
}

function handleSectionHidden(sectionId: string) {
  const startTime = sectionTimers.get(sectionId);
  if (startTime) {
    const timeSpent = Math.round((Date.now() - startTime) / 1000);
    sendEvent('section_time_spent', {
      section_name: sectionId,
      time_seconds: timeSpent,
      device_id: getDeviceId(),
    });
    sectionTimers.delete(sectionId);
  }
}

export function initSectionTracking() {
  const sections = document.querySelectorAll('section[id]');

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        const id = entry.target.id;
        if (entry.isIntersecting) {
          handleSectionVisible(id);
        } else {
          handleSectionHidden(id);
        }
      });
    },
    { threshold: 0.3 }
  );

  sections.forEach((section) => observer.observe(section));
}

// ─── Click Tracking (buttons, cards, external links) ─────────────────────────

export function initClickTracking() {
  document.addEventListener('click', (e) => {
    const target = e.target as HTMLElement;
    const anchor = target.closest('a') as HTMLAnchorElement | null;
    const button = target.closest('button') as HTMLButtonElement | null;
    const card = target.closest('[data-track-card]') as HTMLElement | null;

    // External link clicks
    if (anchor && anchor.href && anchor.target === '_blank') {
      sendEvent('external_link_click', {
        link_url: anchor.href,
        link_text: anchor.textContent?.trim().substring(0, 50) || '',
        section: getClosestSection(anchor),
        device_id: getDeviceId(),
      });
    }

    // Button clicks
    if (button) {
      sendEvent('button_click', {
        button_text: button.textContent?.trim().substring(0, 50) || '',
        section: getClosestSection(button),
        device_id: getDeviceId(),
      });
    }

    // Card clicks (project cards, skill cards, etc.)
    if (card) {
      sendEvent('card_click', {
        card_title: card.querySelector('h3')?.textContent?.trim() || '',
        section: getClosestSection(card),
        device_id: getDeviceId(),
      });
    }
  });
}

function getClosestSection(el: HTMLElement): string {
  const section = el.closest('section[id]') as HTMLElement | null;
  return section?.id || 'unknown';
}

// ─── Page-level Metrics ──────────────────────────────────────────────────────

export function initPageMetrics() {
  const pageLoadTime = Date.now();

  // Track total time on page when user leaves
  window.addEventListener('beforeunload', () => {
    const totalTime = Math.round((Date.now() - pageLoadTime) / 1000);
    sendEvent('page_time_total', {
      time_seconds: totalTime,
      device_id: getDeviceId(),
    });

    // Flush any remaining section timers
    sectionTimers.forEach((startTime, sectionId) => {
      const timeSpent = Math.round((Date.now() - startTime) / 1000);
      sendEvent('section_time_spent', {
        section_name: sectionId,
        time_seconds: timeSpent,
        device_id: getDeviceId(),
      });
    });
  });

  // Track scroll depth
  let maxScroll = 0;
  window.addEventListener('scroll', () => {
    const scrollPercent = Math.round(
      (window.scrollY / (document.body.scrollHeight - window.innerHeight)) * 100
    );
    if (scrollPercent > maxScroll) {
      maxScroll = scrollPercent;
    }
  }, { passive: true });

  window.addEventListener('beforeunload', () => {
    sendEvent('max_scroll_depth', {
      scroll_percent: maxScroll,
      device_id: getDeviceId(),
    });
  });
}

// ─── Send Initial Visit Event with Full Context ──────────────────────────────

export async function sendVisitEvent() {
  const ipData = await getIpAndLocation();
  const deviceInfo = getDeviceInfo();

  sendEvent('portfolio_visit', {
    device_id: getDeviceId(),
    ...deviceInfo,
    ...ipData,
    referrer: document.referrer || 'direct',
    page_url: window.location.href,
    timestamp: new Date().toISOString(),
  });
}

// ─── Master Init ─────────────────────────────────────────────────────────────

export function initAnalytics() {
  // Wait for DOM to be ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', bootstrap);
  } else {
    bootstrap();
  }
}

function bootstrap() {
  sendVisitEvent();
  initSectionTracking();
  initClickTracking();
  initPageMetrics();
}
