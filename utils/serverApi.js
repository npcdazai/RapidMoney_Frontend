/**
 * Base API URL for server-side fetches (SSR / Server Components).
 * - Production: prefers INTERNAL_API_URL (loopback) to avoid CloudFront/public-internet round trips.
 * - Development: prefers NEXT_PUBLIC_API_URL since a local backend is typically not running on :4000.
 */
export const getServerApiUrl = () => {
  if (process.env.NODE_ENV !== "production") {
    return process.env.NEXT_PUBLIC_API_URL || process.env.INTERNAL_API_URL;
  }
  return process.env.INTERNAL_API_URL || process.env.NEXT_PUBLIC_API_URL;
};
