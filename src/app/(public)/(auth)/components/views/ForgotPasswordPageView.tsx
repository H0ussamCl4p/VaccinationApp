import React, { useEffect, useState } from "react";
import Paper from "@mui/material/Paper";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Link from "@fuse/core/Link";
import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authForgotPassword } from "@auth/authApi";
import Alert from "@mui/material/Alert";
import TextField from "@mui/material/TextField";
import { useNavigate } from "react-router";

const schema = z.object({
  email: z.string().email("Enter a valid email").nonempty("Email is required"),
});

type FormType = z.infer<typeof schema>;

const defaultValues: FormType = { email: "" };

function ForgotPasswordPageView() {
  const [submitted, setSubmitted] = useState(false);
  const [serverMsg, setServerMsg] = useState<string | null>(null);
  const [devOtp, setDevOtp] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [resending, setResending] = useState(false);
  const RESEND_COOLDOWN = 60; // seconds
  const [cooldown, setCooldown] = useState(0);
  const [emailValue, setEmailValue] = useState("");
  const navigate = useNavigate();

  const { control, handleSubmit, formState } = useForm<FormType>({
    mode: "onChange",
    defaultValues,
    resolver: zodResolver(schema),
  });
  const { errors, isValid } = formState;

  async function onSubmit(data: FormType) {
    setLoading(true);
    try {
      const res = await authForgotPassword(data.email.trim());
      setServerMsg(res.message);
      setDevOtp(res.devOtp || null);
      setEmailValue(data.email.trim());
      setSubmitted(true);
      setCooldown(RESEND_COOLDOWN);
    } catch (e) {
      setServerMsg("If an account exists, a reset link has been sent.");
      setSubmitted(true);
      setCooldown(RESEND_COOLDOWN);
    } finally {
      setLoading(false);
    }
  }

  async function handleResend() {
    if (!emailValue || cooldown > 0) return;
    setResending(true);
    try {
      const res = await authForgotPassword(emailValue);
      setServerMsg(res.message);
      setDevOtp(res.devOtp || devOtp); // update OTP if provided
      setCooldown(RESEND_COOLDOWN);
    } finally {
      setResending(false);
    }
  }

  // Cooldown timer effect
  useEffect(() => {
    if (cooldown <= 0) return;
    const id = setInterval(() => setCooldown((c) => (c > 0 ? c - 1 : 0)), 1000);
    return () => clearInterval(id);
  }, [cooldown]);

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-16 sm:p-24">
      <Paper className="w-full max-w-md space-y-8 p-8" elevation={3}>
        <div className="space-y-2 text-center">
          <Typography variant="h5" className="font-bold tracking-tight">
            Forgot Password
          </Typography>
          <Typography variant="body2" color="text.secondary">
            Enter your email address and we'll send you instructions to reset
            your password.
          </Typography>
        </div>
        {submitted ? (
          <div className="space-y-4 text-center">
            <Typography variant="subtitle1" className="font-medium">
              Check Your Email
            </Typography>
            <Typography variant="body2" color="text.secondary">
              {serverMsg || "If an account exists, a reset link has been sent."}
            </Typography>
            {devOtp && (
              <Alert severity="info" className="text-left">
                <div className="font-semibold mb-1">Development OTP</div>
                <div className="font-mono tracking-wider text-lg">{devOtp}</div>
                <div className="mt-2 text-xs opacity-80">
                  (Shown only in mock mode for convenience. In production this
                  would arrive via email.)
                </div>
              </Alert>
            )}
            {devOtp && (
              <div className="space-y-3">
                <Typography variant="body2" color="text.secondary">
                  Enter the code you received along with your email to reset
                  your password:
                </Typography>
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    const form = e.currentTarget as HTMLFormElement;
                    const otpField = form.elements.namedItem(
                      "otp"
                    ) as HTMLInputElement | null;
                    if (otpField?.value) {
                      navigate(
                        `/reset-password?email=${encodeURIComponent(emailValue)}&otp=${encodeURIComponent(otpField.value)}`
                      );
                    }
                  }}
                  className="flex flex-col gap-3"
                >
                  <TextField
                    name="otp"
                    label="Enter Code"
                    inputProps={{ inputMode: "numeric", pattern: "[0-9]*" }}
                    required
                  />
                  <Button type="submit" variant="contained" color="primary">
                    Continue
                  </Button>
                </form>
                <div className="flex items-center justify-center gap-2 text-xs text-muted-foreground">
                  <Button
                    size="small"
                    variant="text"
                    disabled={cooldown > 0 || resending}
                    onClick={handleResend}
                  >
                    {resending
                      ? "Resending..."
                      : cooldown > 0
                        ? `Resend code (${cooldown}s)`
                        : "Resend code"}
                  </Button>
                </div>
              </div>
            )}
            <div className="flex flex-col gap-2">
              <Button
                component={Link}
                to="/sign-in"
                variant="contained"
                color="primary"
              >
                Back to Sign In
              </Button>
              <Button
                onClick={() => {
                  setSubmitted(false);
                  setServerMsg(null);
                  setDevOtp(null);
                  setCooldown(0);
                }}
                size="small"
              >
                Submit another email
              </Button>
            </div>
          </div>
        ) : (
          <form
            onSubmit={handleSubmit(onSubmit)}
            className="space-y-6"
            noValidate
          >
            <Controller
              name="email"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Email"
                  type="email"
                  autoFocus
                  fullWidth
                  required
                  error={!!errors.email}
                  helperText={errors.email?.message}
                />
              )}
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              disabled={!isValid || loading}
              fullWidth
            >
              {loading ? "Sending…" : "Send Reset Link"}
            </Button>
            <div className="text-center text-sm">
              <Link to="/sign-in" className="font-medium">
                Back to sign in
              </Link>
            </div>
          </form>
        )}
      </Paper>
    </div>
  );
}

export default ForgotPasswordPageView;
