import { useState, useEffect, useRef } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import LinearProgress from "@mui/material/LinearProgress";
import {
  authVerifyRegistrationOtp,
  authResendRegistrationOtp,
} from "@auth/authApi";
import { useNavigate, useSearchParams } from "react-router";
import { RESEND_OTP_COOLDOWN_SECONDS } from "@/config/runtimeConfig";

export default function VerifyRegistrationOtpPageView() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [otp, setOtp] = useState("");
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState<string | null>(null);
  const [resending, setResending] = useState(false);
  const [resendMsg, setResendMsg] = useState<string | null>(null);
  const [cooldown, setCooldown] = useState(0);
  const [params] = useSearchParams();
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    const preset = params.get("email");
    if (preset) setEmail(preset);
  }, [params]);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError(null);
    setSuccess(null);
    if (!email || !otp) {
      setError("Email and OTP are required");
      return;
    }
    setSubmitting(true);
    try {
      await authVerifyRegistrationOtp({ email, otp });
      setSuccess("You are now registered successfully.");
    } catch (err: any) {
      try {
        const body = await err?.response?.json();
        setError(body?.message || body?.error || "Verification failed");
      } catch {
        setError("Verification failed");
      }
    } finally {
      setSubmitting(false);
    }
  };

  const handleResend = async () => {
    if (!email) {
      setError("Email required to resend");
      return;
    }
    if (cooldown > 0) return;
    setResending(true);
    setResendMsg(null);
    setError(null);
    try {
      const res = await authResendRegistrationOtp({ email });
      setResendMsg(res.message || "OTP resent");
      setCooldown(RESEND_OTP_COOLDOWN_SECONDS);
      if (intervalRef.current) window.clearInterval(intervalRef.current);
      intervalRef.current = window.setInterval(() => {
        setCooldown((c) => {
          if (c <= 1) {
            if (intervalRef.current) window.clearInterval(intervalRef.current);
            intervalRef.current = null;
            return 0;
          }
          return c - 1;
        });
      }, 1000);
    } catch (err: any) {
      try {
        const body = await err?.response?.json();
        setError(body?.message || body?.error || "Resend failed");
      } catch {
        setError("Resend failed");
      }
    } finally {
      setResending(false);
    }
  };

  useEffect(
    () => () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    },
    []
  );

  return (
    <div className="flex min-h-screen items-center justify-center p-12 sm:p-16 md:p-24 overflow-y-auto">
      <Paper
        elevation={4}
        className="w-full mx-auto max-w-full sm:max-w-md md:max-w-lg p-16 sm:p-24 md:p-32"
        sx={{ borderRadius: { xs: 2, sm: 3 }, boxShadow: { xs: 2, sm: 4 } }}
      >
        <Typography variant="h5" className="font-semibold mb-16 text-center">
          Account Verification
        </Typography>
        <Typography
          variant="body2"
          className="mb-24 text-center"
          color="text.secondary"
        >
          Enter the one-time code sent to your email.
        </Typography>
        {!success && (
          <form onSubmit={handleSubmit} noValidate>
            <Stack spacing={{ xs: 1.75, sm: 2.25 }}>
              {error && <Alert severity="error">{error}</Alert>}
              {resendMsg && <Alert severity="info">{resendMsg}</Alert>}
              <TextField
                label="Email"
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
                fullWidth
              />
              <TextField
                label="OTP Code"
                value={otp}
                onChange={(e) => setOtp(e.target.value.trim())}
                inputProps={{
                  inputMode: "numeric",
                  pattern: "[0-9]*",
                  maxLength: 8,
                }}
                required
                fullWidth
              />
              <Button
                type="submit"
                variant="contained"
                color="secondary"
                disabled={submitting}
                fullWidth
              >
                {submitting ? "Verifying..." : "Verify"}
              </Button>
              <Button
                onClick={handleResend}
                disabled={resending || !email || cooldown > 0}
                variant="outlined"
                fullWidth
              >
                {resending
                  ? "Resending..."
                  : cooldown > 0
                    ? `Resend OTP (${cooldown})`
                    : "Resend OTP"}
              </Button>
              {cooldown > 0 && (
                <div className="w-full -mt-2">
                  <LinearProgress
                    variant="determinate"
                    value={
                      ((RESEND_OTP_COOLDOWN_SECONDS - cooldown) /
                        RESEND_OTP_COOLDOWN_SECONDS) *
                      100
                    }
                  />
                  <Typography
                    variant="caption"
                    className="block text-center mt-6"
                    color="text.secondary"
                  >
                    You can request a new code in {cooldown}s
                  </Typography>
                </div>
              )}
              <Button color="inherit" onClick={() => navigate("/sign-in")}>
                Back to Sign In
              </Button>
            </Stack>
          </form>
        )}
        {success && (
          <Stack spacing={{ xs: 2.5, sm: 3 }}>
            <Alert severity="success">{success}</Alert>
            <Button
              variant="contained"
              color="secondary"
              onClick={() => navigate("/sign-in")}
              fullWidth
            >
              Go to Login
            </Button>
          </Stack>
        )}
      </Paper>
    </div>
  );
}
