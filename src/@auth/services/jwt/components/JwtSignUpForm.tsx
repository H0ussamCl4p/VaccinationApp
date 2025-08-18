import React, { useState } from "react";
import { Controller, useForm } from "react-hook-form";
import TextField from "@mui/material/TextField";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import Checkbox from "@mui/material/Checkbox";
import FormHelperText from "@mui/material/FormHelperText";
import Button from "@mui/material/Button";
import InputAdornment from "@mui/material/InputAdornment";
import IconButton from "@mui/material/IconButton";
import Icon from "@mui/material/Icon";
import LinearProgress from "@mui/material/LinearProgress";
import Typography from "@mui/material/Typography";
import zxcvbn from "zxcvbn";
import MenuItem from "@mui/material/MenuItem";
import _ from "lodash";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import useJwtAuth from "../useJwtAuth";
import { DatePicker } from "@mui/x-date-pickers";
import Alert from "@mui/material/Alert";
import Collapse from "@mui/material/Collapse";

/**
 * Form Validation Schema
 */
const schema = z
  .object({
    name: z.string().nonempty("You must enter your name"),
    lastName: z.string().nonempty("You must enter your last name"),
    phoneNumber: z.preprocess(
      (val) => (typeof val === "string" ? val.replace(/[^0-9]/g, "") : val),
      z
        .string()
        .nonempty("You must enter your phone number")
        .regex(/^\d{9,15}$/, "Enter 9-15 digits")
    ),
    region: z.string().nonempty("You must select a region"),
    department: z.string().nonempty("You must enter your department"),
    dateOfBirth: z.date({
      required_error: "You must enter your date of birth",
      invalid_type_error: "Invalid date format",
    }),
    email: z
      .string()
      .email("You must enter a valid email")
      .nonempty("You must enter an email"),
    password: z
      .string()
      .nonempty("Please enter your password.")
      .min(8, "Password is too short - should be 8 chars minimum."),
    passwordConfirm: z.string().nonempty("Password confirmation is required"),
    acceptTermsConditions: z
      .boolean()
      .refine(
        (val) => val === true,
        "The terms and conditions must be accepted."
      ),
  })
  .refine((data) => data.password === data.passwordConfirm, {
    message: "Passwords do not match",
    path: ["passwordConfirm"],
  });

const defaultValues = {
  name: "",
  lastName: "",
  phoneNumber: "",
  region: "",
  department: "",
  dateOfBirth: null as Date | null,
  email: "",
  password: "",
  passwordConfirm: "",
  acceptTermsConditions: false,
};

function JwtSignUpForm() {
  const { signUp } = useJwtAuth();
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirm, setShowConfirm] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [successMessage, setSuccessMessage] = useState<string | null>(null);

  const { control, formState, handleSubmit, setError } = useForm({
    mode: "onChange",
    defaultValues,
    resolver: zodResolver(schema),
  });

  const { isValid, dirtyFields, errors } = formState;

  async function onSubmit(formData) {
    const {
      name,
      lastName,
      phoneNumber,
      region,
      department,
      dateOfBirth,
      email,
      password,
    } = formData;
    try {
      setSubmitting(true);
      const result: any = await signUp({
        name,
        lastName,
        phoneNumber,
        region,
        department,
        dateOfBirth,
        email,
        password,
      });
      if (result?.message && !result?.access_token) {
        setSuccessMessage(result.message);
      }
    } catch (error: any) {
      const httpResponse = error?.response;
      if (httpResponse) {
        try {
          const body = await httpResponse.clone().json();
          const messages: Array<{ field?: string; message: string }> = [];
          if (Array.isArray(body)) {
            body.forEach((e: any) =>
              messages.push({
                field: e.field || e.type,
                message: e.message || String(e),
              })
            );
          } else if (body?.errors && typeof body.errors === "object") {
            Object.entries(body.errors).forEach(([field, msgs]: any) => {
              (Array.isArray(msgs) ? msgs : [msgs]).forEach((m: any) =>
                messages.push({ field, message: String(m) })
              );
            });
          } else if (body?.message) {
            messages.push({ message: body.message });
          }
          if (messages.length) {
            messages.forEach(({ field, message }) => {
              setError((field as any) || "email", { type: "manual", message });
            });
          } else {
            setError("email", {
              type: "manual",
              message: "Registration failed",
            });
          }
        } catch {
          setError("email", { type: "manual", message: "Registration failed" });
        }
      } else {
        setError("email", { type: "manual", message: "Network error" });
      }
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form
      name="registerForm"
      noValidate
      className="flex w-full flex-col justify-center"
      onSubmit={handleSubmit(onSubmit)}
    >
      {successMessage && (
        <Collapse in={!!successMessage}>
          <Alert
            severity="success"
            className="mb-6"
            onClose={() => setSuccessMessage(null)}
          >
            {successMessage} Please check your email to verify your account.
          </Alert>
        </Collapse>
      )}

      <Controller
        name="name"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            className="mb-6"
            label="Name"
            autoFocus
            type="text"
            autoComplete="given-name"
            error={!!errors.name}
            helperText={errors?.name?.message}
            variant="outlined"
            required
            fullWidth
          />
        )}
      />

      <Controller
        name="lastName"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            className="mb-6"
            label="Last name"
            type="text"
            autoComplete="family-name"
            error={!!errors.lastName}
            helperText={errors?.lastName?.message}
            variant="outlined"
            required
            fullWidth
          />
        )}
      />

      <Controller
        name="phoneNumber"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            className="mb-6"
            label="Phone Number"
            type="tel"
            autoComplete="tel"
            error={!!errors.phoneNumber}
            helperText={errors?.phoneNumber?.message}
            variant="outlined"
            required
            fullWidth
          />
        )}
      />

      <Controller
        name="region"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            select
            className="mb-6"
            label="Region"
            autoComplete="address-level1"
            error={!!errors.region}
            helperText={errors?.region?.message}
            variant="outlined"
            required
            fullWidth
          >
            {[
              "Casablanca-Settat",
              "Rabat-Salé-Kénitra",
              "Fès-Meknès",
              "Marrakech-Safi",
              "Tanger-Tétouan-Al Hoceïma",
              "Souss-Massa",
              "Béni Mellal-Khénifra",
              "L'Oriental",
              "Drâa-Tafilalet",
              "Guelmim-Oued Noun",
              "Laâyoune-Sakia El Hamra",
              "Dakhla-Oued Ed-Dahab",
            ].map((region) => (
              <MenuItem key={region} value={region}>
                {region}
              </MenuItem>
            ))}
          </TextField>
        )}
      />

      <Controller
        name="department"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            className="mb-6"
            label="Department"
            type="text"
            autoComplete="organization"
            error={!!errors.department}
            helperText={errors?.department?.message}
            variant="outlined"
            required
            fullWidth
          />
        )}
      />

      <Controller
        name="dateOfBirth"
        control={control}
        render={({ field }) => (
          <DatePicker
            {...field}
            value={field.value}
            onChange={(date) => field.onChange(date)}
            label="Date of Birth"
            format="dd-MM-yyyy" // display as day-month-year
            disableFuture
            openTo="year"
            views={["year", "month", "day"]}
            slotProps={{
              textField: {
                className: "mb-6",
                error: !!errors.dateOfBirth,
                helperText: errors?.dateOfBirth?.message,
                variant: "outlined",
                required: true,
                fullWidth: true,
                placeholder: "dd-mm-yyyy",
              },
            }}
          />
        )}
      />

      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            className="mb-6"
            label="Email"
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
        render={({ field }) => {
          const value = field.value || "";
          const analysis = value ? zxcvbn(value) : null;
          const labels = ["Very weak", "Weak", "Fair", "Good", "Strong"];
          const colors = ["error", "error", "warning", "info", "success"];
          const label = analysis ? labels[analysis.score] : "";
          const color = analysis ? colors[analysis.score] : "inherit";
          return (
            <div className="mb-4 space-y-1">
              <TextField
                {...field}
                className="mb-1"
                label="Password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                error={!!errors.password}
                helperText={errors?.password?.message || label}
                variant="outlined"
                required
                fullWidth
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
              {analysis && value && (
                <div className="flex items-center gap-2">
                  <LinearProgress
                    variant="determinate"
                    value={(analysis.score / 4) * 100}
                    className="flex-1"
                    color={color as any}
                  />
                  <Typography
                    variant="caption"
                    color="text.secondary"
                    className="w-16 text-right"
                  >
                    {label}
                  </Typography>
                </div>
              )}
              {analysis?.feedback &&
              (analysis.feedback.warning ||
                analysis.feedback.suggestions.length) ? (
                <Typography
                  variant="caption"
                  color="text.secondary"
                  className="block"
                >
                  {analysis.feedback.warning ||
                    analysis.feedback.suggestions.join(" ")}
                </Typography>
              ) : null}
            </div>
          );
        }}
      />

      <Controller
        name="passwordConfirm"
        control={control}
        render={({ field }) => (
          <TextField
            {...field}
            className="mb-6"
            label="Password (Confirm)"
            type={showConfirm ? "text" : "password"}
            autoComplete="new-password"
            error={!!errors.passwordConfirm}
            helperText={errors?.passwordConfirm?.message}
            variant="outlined"
            required
            fullWidth
            InputProps={{
              endAdornment: (
                <InputAdornment position="end">
                  <IconButton
                    aria-label={showConfirm ? "Hide password" : "Show password"}
                    onClick={() => setShowConfirm((p) => !p)}
                    edge="end"
                  >
                    <Icon>{showConfirm ? "visibility_off" : "visibility"}</Icon>
                  </IconButton>
                </InputAdornment>
              ),
            }}
          />
        )}
      />

      <Controller
        name="acceptTermsConditions"
        control={control}
        render={({ field }) => (
          <FormControl error={!!errors.acceptTermsConditions}>
            <FormControlLabel
              label="I agree with Terms and Privacy Policy"
              control={<Checkbox size="small" {...field} />}
            />
            <FormHelperText>
              {errors?.acceptTermsConditions?.message}
            </FormHelperText>
          </FormControl>
        )}
      />

      <Button
        variant="contained"
        color="secondary"
        className="mt-6 w-full"
        aria-label="Register"
        disabled={submitting || _.isEmpty(dirtyFields) || !isValid}
        type="submit"
        size="large"
      >
        {submitting ? "Creating account..." : "Create your free account"}
      </Button>
    </form>
  );
}

export default JwtSignUpForm;
