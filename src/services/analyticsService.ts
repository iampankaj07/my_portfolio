import { db, auth } from '../firebaseConfig';
import { collection, addDoc, Timestamp } from 'firebase/firestore';

export interface AnalyticsEvent {
  eventName: string;
  visitorId: string;
  timestamp: any;
  device: string;
  browser: string;
  os: string;
  language: string;
  screenResolution: string;
  referrer: string;
  timezone: string;
  path: string;
  ip?: string;
  city?: string;
  country?: string;
  email?: string; // Captured if provided (e.g. from contact submit)
  isAdmin?: boolean;
  params?: Record<string, any>;
}

// Session cache for location data to avoid duplicate API calls
let cachedLocation: { ip: string; city: string; country: string } | null = null;
let fetchingLocation = false;

// Get or create persistent visitor ID
const getVisitorId = (): string => {
  let visitorId = localStorage.getItem('portfolio_visitor_id');
  if (!visitorId) {
    visitorId = 'vis_' + Math.random().toString(36).substring(2, 15) + Math.random().toString(36).substring(2, 15);
    localStorage.setItem('portfolio_visitor_id', visitorId);
  }
  return visitorId;
};

// Parse User Agent for Device Name
const getDeviceName = (ua: string): string => {
  if (/ipad/i.test(ua)) return 'iPad';
  if (/iphone/i.test(ua)) return 'iPhone';
  if (/android/i.test(ua)) {
    if (/mobile/i.test(ua)) return 'Android Mobile';
    return 'Android Tablet';
  }
  if (/macintosh/i.test(ua)) return 'Mac';
  if (/windows/i.test(ua)) return 'Windows PC';
  if (/linux/i.test(ua)) return 'Linux PC';
  return 'Unknown Device';
};

// Parse User Agent for Browser
const getBrowserName = (ua: string): string => {
  if (/chrome|crios/i.test(ua) && !/edge|edg/i.test(ua) && !/opr/i.test(ua)) return 'Chrome';
  if (/safari/i.test(ua) && !/chrome|crios/i.test(ua)) return 'Safari';
  if (/firefox|fxios/i.test(ua)) return 'Firefox';
  if (/edge|edg/i.test(ua)) return 'Edge';
  if (/opr/i.test(ua)) return 'Opera';
  return 'Other Browser';
};

// Parse User Agent for Operating System
const getOSName = (ua: string): string => {
  if (/windows/i.test(ua)) return 'Windows';
  if (/macintosh|mac os x/i.test(ua)) return 'macOS';
  if (/android/i.test(ua)) return 'Android';
  if (/iphone|ipad|ipod/i.test(ua)) return 'iOS';
  if (/linux/i.test(ua)) return 'Linux';
  return 'Other';
};

// Fetch geolocation info asynchronously
const fetchLocationInfo = async (): Promise<{ ip: string; city: string; country: string } | null> => {
  if (cachedLocation) return cachedLocation;
  if (fetchingLocation) return null;

  fetchingLocation = true;
  try {
    const response = await fetch('https://ipapi.co/json/');
    if (response.ok) {
      const data = await response.json();
      cachedLocation = {
        ip: data.ip || 'Unknown',
        city: data.city || 'Unknown',
        country: data.country_name || 'Unknown',
      };
      return cachedLocation;
    }
  } catch (error) {
    console.warn('Geolocation lookup failed:', error);
  } finally {
    fetchingLocation = false;
  }
  return null;
};

export const analyticsService = {
  trackEvent: async (eventName: string, params?: Record<string, any>, email?: string) => {
    const ua = navigator.userAgent;
    const visitorId = getVisitorId();
    const location = cachedLocation || (await fetchLocationInfo());
    const isAdmin = auth.currentUser ? true : false;

    const eventData: AnalyticsEvent = {
      eventName,
      visitorId,
      timestamp: Timestamp.now(),
      device: getDeviceName(ua),
      browser: getBrowserName(ua),
      os: getOSName(ua),
      language: navigator.language || 'Unknown',
      screenResolution: `${window.innerWidth}x${window.innerHeight}`,
      referrer: document.referrer || 'Direct',
      timezone: Intl.DateTimeFormat().resolvedOptions().timeZone || 'Unknown',
      path: window.location.pathname,
      ip: location?.ip || 'Unknown',
      city: location?.city || 'Unknown',
      country: location?.country || 'Unknown',
      email,
      isAdmin,
      params,
    };

    // Clean undefined values for Firestore compatibility
    const cleanedData = Object.fromEntries(
      Object.entries(eventData).filter(([_, v]) => v !== undefined)
    );

    try {
      await addDoc(collection(db, 'analytics_events'), cleanedData);
    } catch (error) {
      console.error('Failed to log analytics event:', error);
    }
  },
};
