
import { useState } from "react";
import { Outlet, useLocation, useNavigate, useOutletContext } from "react-router-dom";


import { useAppDispatch } from "../../redux/hooks";
import { baseApi } from "../../redux/services/baseApi";
import { removeAccessToken } from "../../utils/tokenStorage";
import type { AuthUser } from "../../redux/features/auth/auth.types";
import DashboardSidebar from "../../components/dashboard/components/DashboardSidebar";
import DashboardHeader from "../../components/dashboard/components/DashboardHeader";

interface ProtectedRouteContext {
  user: AuthUser;
}

const pageMetadata: Record<string, { title: string; description: string }> = {
  "/dashboard": {
    title: "Overview",
    description: "Your recruitment workspace at a glance.",
  },
  "/dashboard/jobs": {
    title: "Jobs",
    description: "Manage your recruitment opportunities.",
  },
  "/dashboard/candidates": {
    title: "Candidates",
    description: "Manage and evaluate your candidates.",
  },
  "/dashboard/settings": {
    title: "Settings",
    description: "Manage your workspace preferences.",
  },
};

export default function DashboardLayout() {
  const { user } = useOutletContext<ProtectedRouteContext>();
  const location = useLocation();
  const navigate = useNavigate();
  const dispatch = useAppDispatch();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const currentPage = pageMetadata[location.pathname] ?? {
    title: "Dashboard",
    description: "Welcome to your recruitment workspace.",
  };

  const handleLogout = () => {
    removeAccessToken();
    dispatch(baseApi.util.resetApiState());
    navigate("/login", { replace: true });
  };

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      <div className="hidden shrink-0 lg:block">
        <DashboardSidebar
          collapsed={collapsed}
          onToggleCollapse={() => setCollapsed((previous) => !previous)}
          onLogout={handleLogout}
        />
      </div>

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close navigation"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute inset-0 bg-black/40"
          />

          <div className="relative h-full w-64">
            <DashboardSidebar
              onNavigate={() => setMobileMenuOpen(false)}
              onLogout={handleLogout}
            />
          </div>
        </div>
      )}

      <div className="flex min-w-0 flex-1 flex-col overflow-hidden">
        <DashboardHeader
          title={currentPage.title}
          description={currentPage.description}
          user={user}
          onMenuClick={() => setMobileMenuOpen(true)}
        />

        <main className="flex-1 overflow-y-auto p-4 sm:p-6 lg:p-8">
        <Outlet context={{ user }} />
        </main>
      </div>
    </div>
  );
}
