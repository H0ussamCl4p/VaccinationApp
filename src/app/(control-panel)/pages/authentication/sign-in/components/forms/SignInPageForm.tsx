"use client";
import { Controller, useForm } from "react-hook-form";
import Button from "@mui/material/Button";
import Checkbox from "@mui/material/Checkbox";
import FormControl from "@mui/material/FormControl";
import FormControlLabel from "@mui/material/FormControlLabel";
import TextField from "@mui/material/TextField";
import Typography from "@mui/material/Typography";
import Link from "@fuse/core/Link";
import _ from "lodash";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import { z } from "zod";
import { zodResolver } from "@hookform/resolvers/zod";
import { signInCopy } from "../../content/signInCopy";
import FormLabel from "@mui/material/FormLabel";

/**
 * Form Validation Schema
 */
const schema = z.object({
  email: z
    .string()
    .email(signInCopy.emailError)
    .nonempty(signInCopy.emailError),
  password: z
    .string()
    .min(8, signInCopy.passwordErrorShort)
    .nonempty(signInCopy.passwordErrorRequired),
  remember: z.boolean().optional(),
});

type FormType = z.infer<typeof schema>;

const defaultValues = {
  email: "",
  password: "",
  remember: true,
};

function SignInPageForm() {
  const { control, formState, handleSubmit, reset } = useForm<FormType>({
    mode: "onChange",
    defaultValues,
    resolver: zodResolver(schema),
  });

  const { isValid, dirtyFields, errors } = formState;

  function onSubmit() {
    reset(defaultValues);
  }

  return (
    <form
      name="loginForm"
      noValidate
      className="flex w-full flex-col justify-center gap-4"
      onSubmit={handleSubmit(onSubmit)}
    >
      <Controller
        name="email"
        control={control}
        render={({ field }) => (
          <FormControl>
            <FormLabel htmlFor="email">{signInCopy.emailLabel}</FormLabel>
            <TextField
              {...field}
              autoFocus
              type="email"
              error={!!errors.email}
              helperText={errors?.email?.message}
              required
              fullWidth
            />
          </FormControl>
        )}
      />

      <Controller
        name="password"
        control={control}
        render={({ field }) => (
          <FormControl>
            <FormLabel htmlFor="password">{signInCopy.passwordLabel}</FormLabel>
            <TextField
              {...field}
              type="password"
              error={!!errors.password}
              helperText={errors?.password?.message}
              required
              fullWidth
            />
          </FormControl>
        )}
      />

      <div className="flex flex-col items-center justify-center sm:flex-row sm:justify-between">
        <Controller
          name="remember"
          control={control}
          render={({ field }) => (
            <FormControl>
              <FormControlLabel
                label={signInCopy.rememberMe}
                control={<Checkbox size="small" {...field} />}
              />
            </FormControl>
          )}
        />

        <Link className="text-md font-medium" to="/pages/auth/forgot-password">
          {signInCopy.forgotPassword}
        </Link>
      </div>

      <Button
        variant="contained"
        color="secondary"
        className="w-full"
        aria-label={signInCopy.submit}
        disabled={_.isEmpty(dirtyFields) || !isValid}
        type="submit"
        size="medium"
      >
        {signInCopy.submit}
      </Button>
    </form>
  );
}

export default SignInPageForm;
