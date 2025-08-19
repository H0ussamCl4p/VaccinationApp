import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useEffect, useState, useRef } from "react";
import { z } from "zod";
import _ from "lodash";
import TextField from "@mui/material/TextField";
import Alert from "@mui/material/Alert";
import Typography from "@mui/material/Typography";
import LinearProgress from "@mui/material/LinearProgress";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import Link from "@fuse/core/Link";
import Button from "@mui/material/Button";
import useJwtAuth from "../useJwtAuth";
import { authResendLoginOtp } from "@auth/authApi";
import { HTTPError } from "ky";

/**
 * Form Validation Schema
 */
const schema = z.object({
  email: z
    .string()
    .email("You must enter a valid email")
    .nonempty("You must enter an email"),
  password: z
    .string()
    .min(4, "Password is too short - must be at least 4 chars.")
    .nonempty("Please enter your password."),
  remember: z.boolean().optional(),
});

type FormType = z.infer<typeof schema>;

const defaultValues: FormType = {
  email: "",
  password: "",
  remember: true,
};

function JwtSignInForm() {
  const { signIn, verifyOtp, pendingOtpEmail } = useJwtAuth();
  const [otp, setOtp] = useState("");
  const [verifying, setVerifying] = useState(false);
  const [otpError, setOtpError] = useState<string | null>(null);
  const [resendMsg, setResendMsg] = useState<string | null>(null);
  const [resending, setResending] = useState(false);
  const [cooldown, setCooldown] = useState(0);
  const [rootError, setRootError] = useState<string | null>(null);
  const intervalRef = useRef<number | null>(null);
  const RESEND_LOGIN_COOLDOWN =
    parseInt(
      import.meta.env.VITE_LOGIN_RESEND_OTP_COOLDOWN_SECONDS || "30",
      10
    ) || 30;

  const { control, formState, handleSubmit, setValue, setError } =
    useForm<FormType>({
      mode: "onChange",
      defaultValues,
      resolver: zodResolver(schema),
    });

  const { isValid, dirtyFields, errors } = formState;

  useEffect(() => {
    setValue("email", "admin@fusetheme.com", {
      shouldDirty: true,
      shouldValidate: true,
    });
    setValue("password", "5;4+0IOx:\\Dy", {
      shouldDirty: true,
      shouldValidate: true,
    });
  }, [setValue]);

  async function onSubmit(formData: FormType) {
    const { email, password, remember } = formData;
    setRootError(null);
    try {
      await signIn({ email, password, remember });
    } catch (err: any) {
      // Explicit classification for wrong credentials (common 401 path)
      if (err instanceof HTTPError && err.response?.status === 401) {
        const generic = "Incorrect email or password";
        setError("password", { type: "manual", message: generic });
        // If backend later differentiates which one, we can parse; for now keep user on page.
        return;
      }
      // HTTP/network error handling (fallback)
      let serverMsg: string | null = null;
      if (err?.response) {
        try {
          const clone = err.response.clone();
          const text = await clone.text();
          try {
            const json = JSON.parse(text);
            serverMsg = json.message || json.error || text;
          } catch {
            serverMsg = text;
          }
        } catch {
          /* ignore */
        }
      } else if (err?.message) {
        serverMsg = err.message;
      }
      const finalMsg = (serverMsg || "Invalid email or password").trim();

      // Decide which field(s) get the error
      const lower = finalMsg.toLowerCase();
      let assigned = false;
      if (/password/.test(lower)) {
        setError("password", { type: "manual", message: finalMsg });
        assigned = true;
      }
      if (
        /email|user not|user does|user doesn|user is not|no user|not found/.test(
          lower
        )
      ) {
        setError("email", { type: "manual", message: finalMsg });
        assigned = true;
      }
      if (!assigned) {
        setRootError(finalMsg);
      } else if (!/password/.test(lower) && /invalid/.test(lower)) {
        // Show root error if generic invalid when already field error
        setRootError(finalMsg);
      }
    }
  }

  // Clear root error when user edits inputs
  useEffect(
    () => {
      setRootError(null);
      // eslint-disable-next-line react-hooks/exhaustive-deps
    },
    [
      /* track field values via formState dirtiness */
    ]
  );

  const handleVerifyOtp = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!pendingOtpEmail) return;
    setOtpError(null);
    if (!otp.trim()) {
      setOtpError("OTP required");
      return;
    }
    setVerifying(true);
    try {
      await verifyOtp?.({ email: pendingOtpEmail, otp: otp.trim() });
    } catch (err: any) {
      try {
        const body = await err?.response?.json();
        setOtpError(body?.message || body?.error || "Invalid code");
      } catch {
        setOtpError("Verification failed");
      }
    } finally {
      setVerifying(false);
    }
  };

  const handleResendOtp = async () => {
    if (!pendingOtpEmail || cooldown > 0) return;
    setResendMsg(null);
    setOtpError(null);
    setResending(true);
    try {
      const res = await authResendLoginOtp({ email: pendingOtpEmail });
      setResendMsg(res.message || "OTP resent");
      setCooldown(RESEND_LOGIN_COOLDOWN);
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
        setOtpError(body?.message || body?.error || "Resend failed");
      } catch {
        setOtpError("Resend failed");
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

  return !pendingOtpEmail ? (
    <form
      name="loginForm"
      noValidate
      className="flex w-full flex-col justify-center"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            className="mb-6"
            label="Email"
            autoFocus
            type="email"
            autoComplete="email"
            error={!!errors.email}
            helperText={errors?.email?.message}
            variant="outlined"
            required
            fullWidth
          />
        )}
      />

      <Controller
        name="password"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            className="mb-6"
            label="Password"
            type="password"
            autoComplete="current-password"
            error={!!errors.password}
            helperText={errors?.password?.message}
            variant="outlined"
            required
            fullWidth
          />
        )}
      />

      {rootError && (
        <Alert severity="error" className="mb-4" role="alert">
          {rootError}
        </Alert>
      )}

      <div className="flex flex-col items-center justify-center sm:flex-row sm:justify-between">
        <Controller
          name="remember"
          control={control}
          render={({ field }) => (
            <FormControl>
              <FormControlLabel
                label="Remember me"
                control={<Checkbox size="small" {...field} />}
              />
            </FormControl>
          )}
        />
        <Link className="text-md font-medium" to="/forgot-password">
          Forgot password?
        </Link>
      </div>

      <Button
        variant="contained"
        color="secondary"
        className="mt-4 w-full"
        aria-label="Sign in"
        disabled={_.isEmpty(dirtyFields) || !isValid}
        type="submit"
        size="large"
      >
        Sign in
      </Button>
    </form>
  ) : (
    <form
      name="otpVerifyForm"
      noValidate
      className="flex w-full flex-col justify-center"
      onSubmit={handleVerifyOtp}
    >
      <TextField
        className="mb-6"
        label="Email"
        value={pendingOtpEmail}
        disabled
        fullWidth
      />
      <TextField
        className="mb-6"
        label="OTP Code"
        value={otp}
        onChange={(e) => setOtp(e.target.value)}
        inputProps={{ inputMode: "numeric", pattern: "[0-9]*", maxLength: 8 }}
        error={!!otpError}
        helperText={otpError || "Enter the code sent to your email"}
        required
        fullWidth
      />
      {resendMsg && (
        <p className="text-center text-sm text-green-600 -mt-2 mb-2">
          {resendMsg}
        </p>
      )}
      {verifying && (
        <div className="w-full mb-4">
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
      {cooldown > 0 && (
        <div className="w-full -mt-1 mb-2">
          <LinearProgress
            variant="determinate"
            value={
              ((RESEND_LOGIN_COOLDOWN - cooldown) / RESEND_LOGIN_COOLDOWN) * 100
            }
          />
          <Typography
            variant="caption"
            className="block text-center mt-4"
            color="text.secondary"
          >
            You can resend a new code in {cooldown}s
          </Typography>
        </div>
      )}
      <Button
        variant="contained"
        color="secondary"
        className="mt-2 w-full"
        aria-label="Verify OTP"
        disabled={verifying || !otp.trim()}
        type="submit"
        size="large"
      >
        {verifying ? "Verifying..." : "Verify OTP"}
      </Button>
      <Button
        variant="outlined"
        className="mt-2 w-full"
        onClick={handleResendOtp}
        disabled={resending || cooldown > 0}
      >
        {resending
          ? "Resending..."
          : cooldown > 0
            ? `Resend OTP (${cooldown})`
            : "Resend OTP"}
      </Button>
      <Button
        color="inherit"
        className="mt-2 w-full"
        onClick={() => {
          // allow retry login without full page reload
          setOtp("");
          setOtpError(null);
          // Clear pending OTP email so form returns to credential input.
          // We can't directly mutate pendingOtpEmail here (comes from context);
          // simplest approach is a soft reload fallback only if context provides a reset API in future.
          // For now we just inform user they can re-open login page.
          console.debug("[auth] OTP canceled by user");
        }}
      >
        Cancel
      </Button>
    </form>
  );
}

export default JwtSignInForm;
