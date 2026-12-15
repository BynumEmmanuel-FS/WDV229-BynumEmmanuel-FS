export const AppRoutes = {
  HOME: "/",
  AUTH_LAYOUT: "/authenticate",
  LOGIN: "/authenticate",
  REGISTER: "/authenticate/register",
  DASHBOARD: "/dashboard",
  SEARCH: "/search",
  SETTINGS: "/settings",
  DETAILS_LAYOUT: "/details",
  VEHICLE_SPECS: "/details/vehicle-specs",
  MAINT_SERVICE_HISTORY: "/details/maint-service-history",
  // MAINT_SCHEDULE: "/details/maint-schedule",
} as const;

export type AppRoute = (typeof AppRoutes)[keyof typeof AppRoutes];
