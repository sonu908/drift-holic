// Store-wide settings. Update these values to match the live business details.

export const SITE_NAME = 'Drift Holic';
export const SITE_TAGLINE = 'RC Hobby • Ride • Explore • Enjoy';

// WhatsApp number in international format without "+" or spaces (placeholder).
export const WHATSAPP_NUMBER = '919999999999';
export const INSTAGRAM_URL = 'https://www.instagram.com/';
export const YOUTUBE_URL = 'https://www.youtube.com/';
export const SUPPORT_EMAIL = 'support@example.com';

// Signing in with this email unlocks the admin panel (local demo auth).
export const ADMIN_EMAIL = 'admin@driftholic.com';

export const CURRENCY = 'INR';
export const LOCALE = 'en-IN';

// Checkout shipping options (amounts in INR).
export const EXPRESS_SHIPPING_FEE = 199;

export const buildWhatsAppLink = (message) => (
  `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`
);
