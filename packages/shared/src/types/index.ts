// Shared types used by both apps/backend and apps/mobile.
// Kept intentionally minimal in Module 1 — grows as each feature
// module is built, so frontend and backend never drift apart.

export interface User {
  id: string;
  phone?: string | null;
  email?: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface HealthResponse {
  status: "ok";
  db: "ok" | "error";
  timestamp: string;
}
