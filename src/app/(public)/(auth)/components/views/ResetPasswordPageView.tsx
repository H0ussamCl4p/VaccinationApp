import React, { useMemo, useState } from "react";
import Paper from "@mui/material/Paper";
import TextField from "@mui/material/TextField";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Link from "@fuse/core/Link";
import Icon from "@mui/material/Icon";
import { z } from "zod";
import { useForm, Controller } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { authResetPassword } from "@auth/authApi";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import LinearProgress from "@mui/material/LinearProgress";
import { useSearchParams, useNavigate } from "react-router";

// Simple password strength scoring (0-4)
function passwordStrengthScore(pw: string): number {
  let score = 0;
  if (!pw) return 0;
  if (pw.length >= 8) score++;
  if (/[A-Z]/.test(pw)) score++;
  if (/[a-z]/.test(pw)) score++;
  if (/\d/.test(pw)) score++;
  if (/[^A-Za-z0-9]/.test(pw)) score++; // allow 5 but cap at 4 for bar
  return Math.min(score, 4);
}

function strengthLabel(score: number): { label: string; color: string } {
  switch (score) {
    case 0:
    case 1:
      return { label: "Weak", color: "error" };
    case 2:
      return { label: "Fair", color: "warning" };
    case 3:
      return { label: "Good", color: "info" };
    case 4:
    default:
      return { label: "Strong", color: "success" };
  }
}

const schema = z
  .object({
    email: z.string().email("Valid email required"),
    otp: z
      .string()
      .min(6, "Code must be 6 digits")
      .max(6, "Code must be 6 digits"),
    password: z
      .string()
      .min(8, "Password must be at least 8 characters")
      .regex(
        /^(?=.*[A-Z])(?=.*[a-z])(?=.*\d).+$/,
        "Use upper, lower & a number"
      ),
    confirmPassword: z.string(),
  })
  .refine((data) => data.password === data.confirmPassword, {
    message: "Passwords do not match",
    path: ["confirmPassword"],
  });

type FormType = z.infer<typeof schema>;

function ResetPasswordPageView() {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const email = params.get("email") || "";
  const otp = params.get("otp") || "";
  const [serverMsg, setServerMsg] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);

  const { control, handleSubmit, formState } = useForm<FormType>({
    mode: "onChange",
    defaultValues: { email, otp, password: "", confirmPassword: "" },
    resolver: zodResolver(schema),
  });

  const { errors, isValid } = formState;

  async function onSubmit(data: FormType) {
    setLoading(true);
    try {
      const res = await authResetPassword({
        email: data.email,
        otp: data.otp,
        password: data.password,
      });
      setServerMsg(res.message);
      setSuccess(true);
    } catch (e) {
      setServerMsg("Unable to reset password with this link.");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="flex min-h-screen flex-col items-center justify-center p-16 sm:p-24">
      <Paper className="w-full max-w-md space-y-8 p-8" elevation={3}>
        <div className="space-y-2 text-center">
          <Typography variant="h5" className="font-bold tracking-tight">
            Reset Password
          </Typography>
          <Typography variant="body2" color="text.secondary">
            {success
              ? "Password reset complete."
              : "Choose a new secure password."}
          </Typography>
        </div>
        {success ? (
          <div className="space-y-4 text-center">
            <Icon color="success" fontSize="large">
              check_circle
            </Icon>
            <Typography variant="body2" color="text.secondary">
              {serverMsg || "Your password has been reset."}
            </Typography>
            <Button
              variant="contained"
              color="primary"
              onClick={() => navigate("/sign-in")}
            >
              Sign In
            </Button>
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
                  fullWidth
                  required
                  error={!!errors.email}
                  helperText={errors.email?.message}
                  disabled={!!email}
                />
              )}
            />
            <Controller
              name="otp"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Code"
                  inputProps={{
                    inputMode: "numeric",
                    pattern: "[0-9]*",
                    maxLength: 6,
                  }}
                  fullWidth
                  required
                  error={!!errors.otp}
                  helperText={errors.otp?.message}
                  disabled={!!otp}
                />
              )}
            />
            <Controller
              name="password"
              control={control}
              render={({ field }) => {
                const value = field.value || "";
                const strengthScore = passwordStrengthScore(value);
                const strengthMeta = strengthLabel(strengthScore);
                return (
                  <div className="space-y-1">
                    <TextField
                      {...field}
                      label="New Password"
                      type={showPassword ? "text" : "password"}
                      fullWidth
                      required
                      error={!!errors.password}
                      helperText={
                        errors.password?.message || strengthMeta.label
                      }
                      InputProps={{
                        endAdornment: (
                          <InputAdornment position="end">
                            <IconButton
                              aria-label={
                                showPassword ? "Hide password" : "Show password"
                              }
                              onClick={() => setShowPassword((p) => !p)}
                              edge="end"
                            >
                              <Icon>
                                {showPassword ? "visibility_off" : "visibility"}
                              </Icon>
                            </IconButton>
                          </InputAdornment>
                        ),
                      }}
                    />
                    {value && (
                      <div className="flex items-center gap-2">
                        <LinearProgress
                          variant="determinate"
                          value={(strengthScore / 4) * 100}
                          className="flex-1"
                          color={strengthMeta.color as any}
                        />
                        <Typography
                          variant="caption"
                          color="text.secondary"
                          className="w-16 text-right"
                        >
                          {strengthMeta.label}
                        </Typography>
                      </div>
                    )}
                  </div>
                );
              }}
            />
            <Controller
              name="confirmPassword"
              control={control}
              render={({ field }) => (
                <TextField
                  {...field}
                  label="Confirm Password"
                  type={showConfirm ? "text" : "password"}
                  fullWidth
                  required
                  error={!!errors.confirmPassword}
                  helperText={errors.confirmPassword?.message}
                  InputProps={{
                    endAdornment: (
                      <InputAdornment position="end">
                        <IconButton
                          aria-label={
                            showConfirm ? "Hide password" : "Show password"
                          }
                          onClick={() => setShowConfirm((p) => !p)}
                          edge="end"
                        >
                          <Icon>
                            {showConfirm ? "visibility_off" : "visibility"}
                          </Icon>
                        </IconButton>
                      </InputAdornment>
                    ),
                  }}
                />
              )}
            />
            <Button
              type="submit"
              variant="contained"
              color="primary"
              fullWidth
              disabled={!isValid || loading}
            >
              {loading ? "Resetting…" : "Reset Password"}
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

export default ResetPasswordPageView;
