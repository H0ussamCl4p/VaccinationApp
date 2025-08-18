import { useState, useEffect } from "react";
import Button from "@mui/material/Button";
import Paper from "@mui/material/Paper";
import Typography from "@mui/material/Typography";
import Alert from "@mui/material/Alert";
import Stack from "@mui/material/Stack";
import {
  authVerifyRegistrationOtp,
  authResendRegistrationOtp,
} from "@auth/authApi";
import { useNavigate, useSearchParams } from "react-router";
import { RESEND_OTP_COOLDOWN_SECONDS } from "@/config/runtimeConfig";
import OtpVerificationBlock from "@/components/OtpVerificationBlock";

export default function VerifyRegistrationOtpPageView() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [success, setSuccess] = useState<string | null>(null);
  const [params] = useSearchParams();

  useEffect(() => {
    const preset = params.get("email");
    if (preset) setEmail(preset);
  }, [params]);

  const handleVerify = async (emailArg: string, otpArg: string) => {
    await authVerifyRegistrationOtp({ email: emailArg, otp: otpArg });
    setSuccess("You are now registered successfully.");
  };

  const handleResend = async (emailArg: string) => {
    return authResendRegistrationOtp({ email: emailArg });
  };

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
          <OtpVerificationBlock
            email={email}
            onEmailChange={setEmail}
            onVerify={handleVerify}
            onResend={handleResend}
            resendCooldownSeconds={RESEND_OTP_COOLDOWN_SECONDS}
            verifyButtonLabel="Verify"
            resendButtonLabel="Resend OTP"
            showBackToLogin
            backToLoginLabel="Back to Sign In"
            onBackToLogin={() => navigate("/sign-in")}
          />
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
