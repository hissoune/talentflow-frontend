import {
  BrowserRouter,
  Routes,
  Route,
} from "react-router-dom";

import { LandingPage } from "./pages/LandingPage";
import { Login } from "./pages/auth/login";
import { Register } from "./pages/auth/register";
import { PublicRoute } from "./components/shared/publicRoutes";
import { ProtectedRoute } from "./components/shared/ProtectedRoutes";
import DashboardLayout from "./pages/dashboard/DashboardLayout";
import OverviewPage from "./pages/dashboard/OverviewPage";
import DashboardSectionPage from "./pages/dashboard/DashboardSectionPage";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route element={<PublicRoute />}>
          <Route path="/" element={<LandingPage />} />
          <Route path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
        </Route>
         <Route element={<ProtectedRoute />}>
          <Route path="/dashboard" element={<DashboardLayout />}>
            <Route index element={<OverviewPage />} />
            <Route
              path="jobs"
              element={
                <DashboardSectionPage
                  title="Jobs"
                  description="Manage your recruitment opportunities."
                />
              }
            />

            <Route
              path="candidates"
              element={
                <DashboardSectionPage
                  title="Candidates"
                  description="Manage and evaluate candidates."
                />
              }
            />

            <Route
              path="settings"
              element={
                <DashboardSectionPage
                  title="Settings"
                  description="Manage your workspace preferences."
                />
              }
            />
          </Route>
         </Route>

      </Routes>
    </BrowserRouter>
  );
}

export default App;