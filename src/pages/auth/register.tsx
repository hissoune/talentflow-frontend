import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

import { useRegisterMutation } from "../../redux/features/auth/registerApi";
import {
  RegisterForm,
  type RegisterFormValues,
} from "./components/registerForm";
import { AuthPageLayout } from "./components/authLayout";

import { getErrorMessage } from "../../utils/getErrorMessage";

export function Register() {
  const navigate = useNavigate();

  const [register, { isLoading }] = useRegisterMutation();
  const [error, setError] = useState<string>();

  async function handleRegister(values: RegisterFormValues) {
    setError(undefined);

    try {
     await register(values).unwrap();


      navigate("/dashboard", { replace: true });
    } catch (err) {
      setError(getErrorMessage(err));
    }
  }

  return (
    <AuthPageLayout
      title="Create your account"
      description="Get started with TalentFlow and organize your recruitment process."
      footer={
        <>
          Already have an account?{" "}
          <Link
            to="/login"
            className="font-medium text-foreground underline underline-offset-4"
          >
            Sign in
          </Link>
        </>
      }
    >
      <RegisterForm
        onSubmit={handleRegister}
        isLoading={isLoading}
        error={error}
      />
    </AuthPageLayout>
  );
}