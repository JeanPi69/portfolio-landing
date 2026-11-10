// Shared by the contact form (client) and the /api/contact route (server).
export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export const CONTACT_LIMITS = {
  name: 100,
  email: 254,
  message: 5000,
} as const;

export function isValidEmail(email: string) {
  return EMAIL_REGEX.test(email);
}
