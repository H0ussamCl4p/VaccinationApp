import { useState, useEffect, useRef } from "react";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Stack from "@mui/material/Stack";
import Alert from "@mui/material/Alert";
import Typography from "@mui/material/Typography";
import LinearProgress from "@mui/material/LinearProgress";

export interface OtpVerificationBlockProps {
  email: string;
  onEmailChange?: (email: string) => void; // provide to make email editable
  readOnlyEmail?: boolean;
  onVerify: (email: string, otp: string) => Promise<void> | void;
  onResend?: (
    email: string
  ) => Promise<{ message?: string; error?: string } | void> | void;
  resendCooldownSeconds?: number; // default 30
  allowResend?: boolean; // default true if onResend provided
  onCancel?: () => void;
  verifyButtonLabel?: string;
  resendButtonLabel?: string;
  emailLabel?: string;
  otpLabel?: string;
  showBackToLogin?: boolean;
  backToLoginLabel?: string;
  onBackToLogin?: () => void;
  autoFocusOtp?: boolean;
}

export default function OtpVerificationBlock(props: OtpVerificationBlockProps) {
  const {
    email,
    onEmailChange,
    readOnlyEmail = false,
    onVerify,
    onResend,
    resendCooldownSeconds = 30,
    allowResend = true,
    onCancel,
    verifyButtonLabel = "Verify OTP",
    resendButtonLabel = "Resend OTP",
    emailLabel = "Email",
    otpLabel = "OTP Code",
    showBackToLogin,
    backToLoginLabel = "Back",
    onBackToLogin,
    autoFocusOtp = true,
  } = props;

  const [otp, setOtp] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [resendMsg, setResendMsg] = useState<string | null>(null);
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const intervalRef = useRef<number | null>(null);

  useEffect(() => {
    return () => {
      if (intervalRef.current) window.clearInterval(intervalRef.current);
    };
  }, []);

  const handleVerify = async (e: React.FormEvent) => {
    e.preventDefault();
    setOtpError(null);
    if (!email || !otp.trim()) {
      if (!email) setOtpError("Email required");
      if (!otp.trim()) setOtpError("OTP required");
      return;
    }
    setVerifying(true);
    try {
      await onVerify(email, otp.trim());
    } catch (err: any) {
      try {
        const body = await err?.response?.json?.();
        setOtpError(body?.message || body?.error || "Verification failed");
      } catch {
        setOtpError("Verification failed");
      }
    } finally {
      setVerifying(false);
    }
  };

  const handleResend = async () => {
    if (!onResend || !allowResend || resending || cooldown > 0) return;
    setResendMsg(null);
    setOtpError(null);
    setResending(true);
    try {
      const result: any = await onResend(email);
      if (result?.error) {
        setOtpError(result.error);
      } else {
        // Build success message including timestamp if provided
        const ts = result?.timestamp;
        let formattedTs: string | undefined;
        if (ts) {
          try {
            const d = new Date(ts);
            if (!isNaN(d.getTime())) {
              formattedTs = d.toLocaleString();
            }
          } catch {
            /* ignore */
          }
        }
        const baseMsg = result?.message || "OTP resent";
        setResendMsg(formattedTs ? `${baseMsg} • ${formattedTs}` : baseMsg);
      }
      // Dynamic cooldown: server may send cooldown / cooldownSeconds / retryAfterSeconds
      let nextCooldown =
        result?.cooldown ??
        result?.cooldownSeconds ??
        result?.retryAfterSeconds;
      if (typeof nextCooldown !== "number" || nextCooldown <= 0) {
        // Fallback to configured prop
        nextCooldown = resendCooldownSeconds;
      }
      setCooldown(nextCooldown);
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
        const body = await err?.response?.json?.();
        setOtpError(body?.message || body?.error || "Resend failed");
      } catch {
        setOtpError("Resend failed");
      }
    } finally {
      setResending(false);
    }
  };

  return (
    <form
      onSubmit={handleVerify}
      noValidate
      className="flex w-full flex-col justify-center"
    >
      <Stack spacing={2}>
        {resendMsg && <Alert severity="success">{resendMsg}</Alert>}
        {otpError && <Alert severity="error">{otpError}</Alert>}
        <TextField
          label={emailLabel}
          type="email"
          value={email}
          onChange={(e) => !readOnlyEmail && onEmailChange?.(e.target.value)}
          disabled={readOnlyEmail}
          required
          fullWidth
        />
        <TextField
          label={otpLabel}
          value={otp}
          onChange={(e) => setOtp(e.target.value)}
          inputProps={{ inputMode: "numeric", pattern: "[0-9]*", maxLength: 8 }}
          required
          fullWidth
          autoFocus={autoFocusOtp}
        />
        <Button
          type="submit"
          variant="contained"
          color="secondary"
          disabled={verifying}
          fullWidth
        >
          {verifying ? "Verifying..." : verifyButtonLabel}
        </Button>
        {verifying && (
          <div className="w-full -mt-2">
            <LinearProgress />
            <Typography
              variant="caption"
              className="block text-center mt-4"
              color="text.secondary"
            >
              Verifying code...
            </Typography>
          </div>
        )}
        {onResend && allowResend && (
          <>
            <Button
              onClick={handleResend}
              disabled={resending || cooldown > 0}
              variant="outlined"
              fullWidth
            >
              {resending
                ? "Resending..."
                : cooldown > 0
                  ? `${resendButtonLabel} (${cooldown})`
                  : resendButtonLabel}
            </Button>
            {cooldown > 0 && (
              <div className="w-full -mt-2">
                <LinearProgress
                  variant="determinate"
                  value={
                    ((resendCooldownSeconds - cooldown) /
                      resendCooldownSeconds) *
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
          </>
        )}
        {onCancel && (
          <Button color="inherit" onClick={onCancel} fullWidth>
            Cancel
          </Button>
        )}
        {showBackToLogin && onBackToLogin && (
          <Button color="inherit" onClick={onBackToLogin} fullWidth>
            {backToLoginLabel}
          </Button>
        )}
      </Stack>
    </form>
  );
}
