"use client";
import { Controller, useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import TextField from "@mui/material/TextField";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import FormControlLabel from "@mui/material/FormControlLabel";
import Switch from "@mui/material/Switch";
import FormHelperText from "@mui/material/FormHelperText";
import Button from "@mui/material/Button";
import Typography from "@mui/material/Typography";
import Chip from "@mui/material/Chip";
import _ from "lodash";
import { useEffect, useRef, useState } from "react";
import { useQueryClient } from "@tanstack/react-query";
import { useSecuritySettings } from "../../api/hooks/security/useSecuritySettings";
import { useChangePassword } from "../../api/hooks/security/useChangePassword";
import { settingsApiService } from "../../api/services/settingsApiService";
import Alert from "@mui/material/Alert";
import FormControl from "@mui/material/FormControl";
import FormLabel from "@mui/material/FormLabel";

// Form handling only for 2FA toggle now
const defaultValues: TwoFaFormType = {
  twoStepVerification: false,
};

/**
 * Form Validation Schema
 */
const twoFaSchema = z.object({
  twoStepVerification: z.boolean(),
});

type TwoFaFormType = z.infer<typeof twoFaSchema>;

function SecurityTabView() {
  const { data: securitySettings } = useSecuritySettings();
  // Removed generic security settings update (only 2FA remains)
  const {
    mutate: changePassword,
    isPending: changingPw,
    isSuccess: pwSuccess,
    error: pwError,
    reset: resetPwMutation,
  } = useChangePassword();
  const pwErrorMessage = (pwError as any)?.response
    ? "Current password is incorrect"
    : (pwError as any)?.message;

  const {
    control,
    reset: reset2fa,
    handleSubmit: handleSubmit2fa,
    formState: { errors: twoFaErrors },
    watch: watch2fa,
  } = useForm<TwoFaFormType>({
    defaultValues,
    mode: "all",
    resolver: zodResolver(twoFaSchema),
  });

  // Separate small form for password change
  const passwordSchema = z.object({
    currentPassword: z.string().min(1, "Required"),
    newPassword: z.string().min(6, "Min 6 chars"),
  });
  type PasswordForm = z.infer<typeof passwordSchema>;
  const {
    register: registerPw,
    handleSubmit: handleSubmitPw,
    reset: resetPwForm,
    watch: watchPw,
    formState: { errors: pwFormErrors, isSubmitting: pwFormSubmitting },
  } = useForm<PasswordForm>({
    defaultValues: { currentPassword: "", newPassword: "" },
    mode: "onChange",
    resolver: zodResolver(passwordSchema),
  });

  useEffect(() => {
    reset2fa(securitySettings);
  }, [securitySettings, reset2fa]);

  // Removed success & error side-effects tied to generic update

  /**
   * Form Submit
   */
  // Track original 2FA state to know if changed
  const initialTwoFaRef = useRef<boolean | null>(false); // baseline
  const [twoFaStatusMsg, setTwoFaStatusMsg] = useState<string | null>(null);
  const [twoFaError, setTwoFaError] = useState<string | null>(null);
  const [updating2fa, setUpdating2fa] = useState(false);
  const queryClient = useQueryClient();

  useEffect(() => {
    if (securitySettings) {
      initialTwoFaRef.current = securitySettings.twoStepVerification ?? false;
    }
  }, [securitySettings]);

  async function applyTwoFactorIfNeeded(newValue: boolean) {
    if (newValue === initialTwoFaRef.current) return; // no change
    setTwoFaStatusMsg(null);
    setTwoFaError(null);
    setUpdating2fa(true);
    try {
      const res = await settingsApiService.setTwoFactor(newValue);
      setTwoFaStatusMsg(
        res?.message ||
          (newValue
            ? "Two-factor authentication enabled."
            : "Two-factor authentication disabled.")
      );
      initialTwoFaRef.current = newValue; // persist new baseline
      // Update cached security settings so UI reflects new state without refetch
      queryClient.setQueryData(["settings", "security"], (prev: any) => ({
        ...(prev || {}),
        twoStepVerification:
          res?.enabled ?? res?.twoFactorEnabled ?? newValue ?? false,
      }));
    } catch (e: any) {
      setTwoFaError(
        e?.response
          ? `Update failed (${e.response.status})`
          : e?.message || "Update failed"
      );
      // rollback toggle visually
      reset2fa({
        twoStepVerification: initialTwoFaRef.current || false,
      });
    } finally {
      setUpdating2fa(false);
    }
  }

  async function onSubmit2fa(formData: TwoFaFormType) {
    await applyTwoFactorIfNeeded(formData.twoStepVerification);
  }

  const currentPasswordVal = watchPw("currentPassword");
  const newPasswordVal = watchPw("newPassword");
  const canChangePassword = Boolean(currentPasswordVal && newPasswordVal);

  const submitPassword = handleSubmitPw((vals) => {
    changePassword(
      { currentPassword: vals.currentPassword, newPassword: vals.newPassword },
      {
        onSuccess: () => {
          resetPwForm({ currentPassword: "", newPassword: "" });
        },
      }
    );
  });

  // Determine if any non-password fields are dirty for Save Preferences button
  const currentTwoFa = watch2fa("twoStepVerification");
  const hasPendingTwoFaChange = currentTwoFa !== initialTwoFaRef.current;

  return (
    <div className="w-full max-w-5xl">
      {pwSuccess && (
        <Alert severity="success" className="mb-4">
          Password changed successfully.
        </Alert>
      )}
      {pwError && (
        <Alert severity="error" className="mb-4">
          {pwErrorMessage || "Password change failed"}
        </Alert>
      )}
      {/* Root-level errors removed (no generic update call) */}
      {twoFaStatusMsg && (
        <Alert severity="success" className="mb-4">
          {twoFaStatusMsg}
        </Alert>
      )}
      {twoFaError && (
        <Alert severity="error" className="mb-4">
          {twoFaError}
        </Alert>
      )}
      {/* Password change small form */}
      <form
        onSubmit={submitPassword}
        className="mb-12 flex w-full flex-col gap-4 rounded border border-divider p-6"
      >
        <Typography className="text-lg font-medium">
          Change your password
        </Typography>
        <TextField
          label="Current password"
          type="password"
          {...registerPw("currentPassword")}
          error={!!pwFormErrors.currentPassword}
          helperText={pwFormErrors.currentPassword?.message}
          size="small"
        />
        <TextField
          label="New password"
          type="password"
          {...registerPw("newPassword")}
          error={!!pwFormErrors.newPassword}
          helperText={pwFormErrors.newPassword?.message}
          size="small"
        />
        <div className="flex items-center gap-2">
          <Button
            variant="outlined"
            size="small"
            onClick={() =>
              resetPwForm({ currentPassword: "", newPassword: "" })
            }
            disabled={pwFormSubmitting}
            type="button"
          >
            Reset
          </Button>
          <Button
            variant="contained"
            size="small"
            disabled={!canChangePassword || changingPw || pwFormSubmitting}
            type="submit"
          >
            {changingPw ? "Changing..." : "Change Password"}
          </Button>
        </div>
        {pwSuccess && (
          <FormHelperText className="text-green-600">
            Password changed successfully.
          </FormHelperText>
        )}
      </form>

      {/* 2FA form */}
      <form
        onSubmit={handleSubmit2fa(onSubmit2fa)}
        className="flex w-full flex-col gap-10"
      >
        <div className="flex flex-col gap-4">
          <div className="w-full">
            <Typography className="text-xl font-medium">
              Security preferences
            </Typography>
            <Typography color="text.secondary">
              Keep your account more secure with following preferences.
            </Typography>
          </div>
          <div className="grid w-full gap-4 sm:grid-cols-4">
            <div className="flex items-center justify-between sm:col-span-4">
              <Controller
                name="twoStepVerification"
                control={control}
                render={({ field: { onChange, value } }) => (
                  <div className="flex w-full flex-col">
                    <FormControlLabel
                      classes={{ root: "m-0", label: "flex flex-1" }}
                      labelPlacement="start"
                      label={
                        <div className="flex items-center gap-2">
                          <span>Enable 2-step authentication</span>
                          <Chip
                            size="small"
                            label={value ? "Enabled" : "Disabled"}
                            color={value ? "success" : "default"}
                            variant={value ? "filled" : "outlined"}
                          />
                        </div>
                      }
                      control={
                        <Switch
                          onChange={(ev) => {
                            const next = ev.target.checked;
                            onChange(next);
                          }}
                          checked={value || false}
                          name="twoStepVerification"
                          disabled={updating2fa}
                        />
                      }
                    />
                    <FormHelperText>
                      Protects you against password theft by requesting an
                      authentication code via SMS on every login.
                    </FormHelperText>
                    {updating2fa && (
                      <FormHelperText>
                        Saving two-factor setting...
                      </FormHelperText>
                    )}
                  </div>
                )}
              />
            </div>
          </div>
        </div>
        <div className="flex items-center justify-end">
          <Button
            variant="contained"
            color="secondary"
            disabled={updating2fa || !hasPendingTwoFaChange}
            type="submit"
          >
            {updating2fa
              ? "Saving..."
              : hasPendingTwoFaChange
                ? "Save 2FA"
                : "Saved"}
          </Button>
        </div>
      </form>
    </div>
  );
}

export default SecurityTabView;
