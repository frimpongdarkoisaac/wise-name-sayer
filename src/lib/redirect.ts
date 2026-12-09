// Only allow redirects to pages on THIS site (blocks "open redirect" tricks).
export const safeRedirect = (value: string | null | undefined): string => {
  if (!value) return "/";
  if (!value.startsWith("/") || value.startsWith("//") || value.includes("\\")) return "/";
  return value;
};
