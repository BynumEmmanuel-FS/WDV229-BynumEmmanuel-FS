import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter, Route, Routes } from "react-router";
import "./index.css";
import AppLayout from "./pages/AppLayout.tsx";
import AuthLayout from "./pages/authentication/AuthLayout.tsx";
import AuthPage from "./pages/authentication/AuthPage.tsx";
import AuthRegistrationPage from "./pages/authentication/register/AuthRegistrationPage.tsx";
import DetailsLayout from "./pages/details/DetailsLayout.tsx";
import MaintSchedulerPage from "./pages/details/MaintSchedulerPage.tsx";
import MaintServiceHistoryPage from "./pages/details/MaintServiceHistoryPage.tsx";
import VehicleSpecPage from "./pages/details/VehicleSpecPage.tsx";
// import HomePage from "./pages/home/HomePage.tsx";
import ProtectedRoute from "#customs/page/ProtectedRoute.tsx";
import { AppRoutes } from "#utils/app-routes.ts";
import DashboardPage from "./pages/dashboard/DashboardPage.tsx";
import SearchPage from "./pages/search/SearchPage.tsx";
import SettingsPage from "./pages/settings/SettingsPage.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route element={<AppLayout />}>
          <Route path={AppRoutes.HOME} element={<DashboardPage />} />
          <Route path={AppRoutes.AUTH_LAYOUT} element={<AuthLayout />}>
            <Route path={AppRoutes.LOGIN} element={<AuthPage />} />
            <Route
              path={AppRoutes.REGISTER}
              element={<AuthRegistrationPage />}
            />
          </Route>
          <Route
            path={AppRoutes.DASHBOARD}
            element={<ProtectedRoute render={<DashboardPage />} />}
          />
          <Route
            path={AppRoutes.SEARCH}
            element={<ProtectedRoute render={<SearchPage />} />}
          />
          <Route
            path={AppRoutes.SETTINGS}
            element={<ProtectedRoute render={<SettingsPage />} />}
          />
          <Route
            path={AppRoutes.DETAILS_LAYOUT}
            element={<ProtectedRoute render={<DetailsLayout />} />}
          >
            <Route
              path={AppRoutes.VEHICLE_SPECS}
              element={<VehicleSpecPage />}
            />
            <Route
              path={AppRoutes.MAINT_SERVICE_HISTORY}
              element={<MaintServiceHistoryPage />}
            />
            <Route
              path={AppRoutes.MAINT_SCHEDULE}
              element={<MaintSchedulerPage />}
            />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  </StrictMode>,
);
