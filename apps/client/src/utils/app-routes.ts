export const AppRoutes = {
  HOME: "/",
  AUTH_LAYOUT: "/authenticate",
  LOGIN: "/authenticate",
  REGISTER: "/register",
  DASHBOARD: "/dashboard",
  SEARCH: "/search",
  SETTINGS: "/settings",
  DETAILS_LAYOUT: "/details/:vin",
  VEHICLE_SPECS: "/details/:vin/specs",
  MAINT_SERVICE_HISTORY: "/details/:vin/maint",
  // MAINT_SCHEDULE: "/details/maint-schedule",
} as const;

export type AppRoute = (typeof AppRoutes)[keyof typeof AppRoutes];
