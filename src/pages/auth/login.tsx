import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useLoginMutation } from "../../redux/features/auth/loginApi";
import { LoginForm, type LoginFormValues } from "./components/loginForm";
import { AuthPageLayout } from "./components/authLayout";

import { getErrorMessage } from "../../utils/getErrorMessage";

export function Login() {
  const navigate = useNavigate();

  const [login, { isLoading }] = useLoginMutation();
  const [error, setError] = useState<string>();

  async function handleLogin(values: LoginFormValues) {
    setError(undefined);

    try {
       await login(values).unwrap();
      
      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <AuthPageLayout
      title="Welcome back"
      description="Sign in to your TalentFlow account to continue."
      footer={
        <>
          Don't have an account?{" "}
          <Link
            to="/register"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Create an account
          </Link>
        </>
      }
    >
      <LoginForm
        onSubmit={handleLogin}
        isLoading={isLoading}
        error={error}
      />
    </AuthPageLayout>
  );
}