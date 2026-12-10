/**
 * Centralized Runtime Configuration & Integration Readiness
 * Reads environment variables strictly without fabricating secrets or credentials.
 */

export const SITE_URL =
  (process.env.NEXT_PUBLIC_SITE_URL || 'https://mubylabs.com').replace(/\/$/, '');

export const PUBLIC_CONFIG = {
  siteName: 'MUBY LABS',
  whatsappNumber: (process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || '51921751075').replace(/\D/g, ''),
  whatsappDisplay: process.env.NEXT_PUBLIC_WHATSAPP_DISPLAY || '+51 921 751 075',
  contactEmail: process.env.NEXT_PUBLIC_CONTACT_EMAIL || 'contact@mubylabs.com',
  linkedinUrl: process.env.NEXT_PUBLIC_LINKEDIN_URL || 'https://www.linkedin.com/company/mubylabs',
} as const;

export function getServerIntegrationStatus() {
  const hasSupabase = Boolean(
    process.env.NEXT_PUBLIC_SUPABASE_URL &&
      (process.env.SUPABASE_SERVICE_ROLE_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY)
  );
  const hasResend = Boolean(
    process.env.RESEND_API_KEY && process.env.CONTACT_NOTIFICATION_EMAIL
  );
  const hasWhatsApp = Boolean(PUBLIC_CONFIG.whatsappNumber);
  const hasAdminAuth = Boolean(
    process.env.ADMIN_USERNAME &&
      process.env.ADMIN_PASSWORD &&
      process.env.ADMIN_SESSION_SECRET
  );

  return {
    hasSupabase,
    hasResend,
    hasWhatsApp,
    hasAdminAuth,
  };
}
