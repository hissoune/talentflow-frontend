import { useState, type FormEvent } from "react";
import {
  ArrowRight,
  Eye,
  EyeOff,
  LoaderCircle,
} from "lucide-react";

export interface RegisterFormValues {
  firstName: string;
  lastName: string;
  email: string;
  password: string;
}

interface RegisterFormProps {
  onSubmit?: (values: RegisterFormValues) => void | Promise<void>;
  isLoading?: boolean;
  error?: string;
}

const inputClassName =
  "h-12 w-full rounded-lg border border-border bg-surface px-3.5 text-sm text-foreground outline-none transition-all placeholder:text-muted-foreground hover:border-border-strong focus:border-foreground/40 focus:ring-4 focus:ring-foreground/5";

export function RegisterForm({
  onSubmit,
  isLoading = false,
  error,
}: RegisterFormProps) {
  const [firstName, setFirstName] = useState("");
  const [lastName, setLastName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [validationError, setValidationError] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setValidationError("");

    if (password !== confirmPassword) {
      setValidationError("Your passwords don't match. Please try again.");
      return;
    }

    void onSubmit?.({
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.trim(),
      password,
    });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="space-y-2">
            <label
            htmlFor="first-name"
            className="block text-[13px] font-medium"
            >
            First name
            </label>

            <input
            id="first-name"
            type="text"
            autoComplete="given-name"
            placeholder="Your first name"
            value={firstName}
            onChange={(event) => setFirstName(event.target.value)}
            className={inputClassName}
            required
            />
        </div>

        <div className="space-y-2">
            <label
            htmlFor="last-name"
            className="block text-[13px] font-medium"
            >
            Last name
            </label>

            <input
            id="last-name"
            type="text"
            autoComplete="family-name"
            placeholder="Your last name"
            value={lastName}
            onChange={(event) => setLastName(event.target.value)}
            className={inputClassName}
            required
            />
        </div>
        </div>


      <div className="space-y-2">
        <label
          htmlFor="register-email"
          className="block text-[13px] font-medium"
        >
          Email address
        </label>

        <input
          id="register-email"
          type="email"
          autoComplete="email"
          placeholder="name@company.com"
          value={email}
          onChange={(event) => setEmail(event.target.value)}
          className={inputClassName}
          required
        />
      </div>

      <div className="space-y-2">
        <label
          htmlFor="register-password"
          className="block text-[13px] font-medium"
        >
          Password
        </label>

        <div className="relative">
          <input
            id="register-password"
            type={showPassword ? "text" : "password"}
            autoComplete="new-password"
            placeholder="At least 8 characters"
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            className={`${inputClassName} pr-12`}
            minLength={8}
            required
          />

          <button
            type="button"
            onClick={() => setShowPassword((current) => !current)}
            aria-label={showPassword ? "Hide password" : "Show password"}
            aria-pressed={showPassword}
            className="absolute inset-y-0 right-0 flex w-12 items-center justify-center text-muted transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/30"
          >
            {showPassword ? (
              <EyeOff size={17} strokeWidth={1.8} />
            ) : (
              <Eye size={17} strokeWidth={1.8} />
            )}
          </button>
        </div>
      </div>

      <div className="space-y-2">
        <label
          htmlFor="confirm-password"
          className="block text-[13px] font-medium"
        >
          Confirm password
        </label>

        <input
          id="confirm-password"
          type={showPassword ? "text" : "password"}
          autoComplete="new-password"
          placeholder="Enter your password again"
          value={confirmPassword}
          onChange={(event) => setConfirmPassword(event.target.value)}
          className={inputClassName}
          minLength={8}
          required
        />
      </div>

      {(validationError || error) && (
        <div
          role="alert"
          className="rounded-lg border border-destructive/30 bg-destructive/5 px-3.5 py-3 text-sm text-destructive"
        >
          {validationError || error}
        </div>
      )}

      <button
        type="submit"
        disabled={isLoading}
        className="group flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-medium text-primary-foreground transition-all hover:opacity-90 active:scale-[0.99] disabled:cursor-not-allowed disabled:opacity-60 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-foreground/40 focus-visible:ring-offset-2 focus-visible:ring-offset-background"
      >
        {isLoading ? (
          <>
            <LoaderCircle size={17} className="animate-spin" />
            Creating account...
          </>
        ) : (
          <>
            Create account
            <ArrowRight
              size={16}
              className="transition-transform group-hover:translate-x-1"
            />
          </>
        )}
      </button>

      <p className="text-center text-xs leading-5 text-muted">
        Create an account to access your recruitment workspace.
      </p>
    </form>
  );
}