import Typography from "@mui/material/Typography";
import Link from "@fuse/core/Link";
import { signInCopy } from "../../content/signInCopy";

function SignInPageTitle() {
  return (
    <div className="w-full">
      <img className="w-12" src="/assets/images/logo/logo.svg" alt="logo" />

      <Typography className="mt-8 text-4xl leading-[1.25] font-extrabold tracking-tight">
        {signInCopy.title}
      </Typography>
      {signInCopy.bodyIntro && (
        <Typography className="mt-2 text-sm text-textSecondary">
          {signInCopy.bodyIntro}
        </Typography>
      )}
      <div className="mt-0.5 flex items-baseline font-medium">
        <Typography>{signInCopy.haveAccountQuestion}</Typography>
        <Link className="ml-1" to="/sign-up">
          {signInCopy.signUpLink}
        </Link>
      </div>
    </div>
  );
}

export default SignInPageTitle;
