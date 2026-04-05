// NextAuth.js v5 configuration — will be fully implemented in Phase 2
// Placeholder for imports across the app

export const AUTH_CONFIG = {
  sessionStrategy: "jwt" as const,
  pages: {
    signIn: "/login",
    signUp: "/register",
    error: "/login",
  },
};
