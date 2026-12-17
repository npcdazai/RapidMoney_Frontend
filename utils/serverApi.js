/**
 * Base API URL for server-side fetches (SSR / Server Components).
 * Prefers INTERNAL_API_URL (loopback) to avoid CloudFront/public-internet round trips.
 */
export const getServerApiUrl = () =>
  process.env.INTERNAL_API_URL || process.env.NEXT_PUBLIC_API_URL;
