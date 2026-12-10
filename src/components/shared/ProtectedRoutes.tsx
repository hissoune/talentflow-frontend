import { useEffect } from "react";
import { Navigate, Outlet } from "react-router-dom";
import { LoaderCircle } from "lucide-react";

import { useAppDispatch } from "../../redux/hooks";
import { baseApi } from "../../redux/services/baseApi";

import {
  getAccessToken,
  removeAccessToken,
} from "../../utils/tokenStorage";

import { getErrorMessage } from "../../utils/getErrorMessage";
import { isUnauthorizedError } from "../../utils/isUnauthorizedError";
import { useGetCurrentUserQuery } from "../../redux/features/auth/curentUserApi";

export function ProtectedRoute() {
  const dispatch = useAppDispatch();
  const token = getAccessToken();

  const {
    data: user,
    isLoading,
    isFetching,
    error,
    refetch,
  } = useGetCurrentUserQuery(undefined, {
    skip: !token,
    refetchOnMountOrArgChange: true,
  });

  const isUnauthorized = isUnauthorizedError(error);

  useEffect(() => {
    if (isUnauthorized) {
      removeAccessToken();
      dispatch(baseApi.util.resetApiState());
    }
  }, [isUnauthorized, dispatch]);

  if (!token || isUnauthorized) {
    return <Navigate to="/login" replace />;
  }

  if (isLoading || isFetching) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-background">
        <LoaderCircle
          size={24}
          className="animate-spin text-muted"
        />
      </div>
    );
  }

  if (error) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center gap-4 bg-background px-5 text-center">
        <h2 className="text-lg font-semibold">
          Unable to verify your session
        </h2>

        <p className="max-w-sm text-sm text-muted">
          {getErrorMessage(error)}
        </p>

        <button
          onClick={() => void refetch()}
          className="rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
        >
          Try again
        </button>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  return <Outlet context={{ user }} />;
}