import Typography from "@mui/material/Typography";
import Link from "@fuse/core/Link";
import { getAuthContent } from "../../content/authContent";
import { useTranslation } from "react-i18next";

function SignInPageTitle() {
  const { i18n } = useTranslation();
  const { signIn } = getAuthContent(i18n.language);
  return (
    <div className="w-full">
      <img className="w-12" src="/assets/images/logo/logo.svg" alt="logo" />

      <Typography className="mt-8 text-4xl leading-[1.25] font-extrabold tracking-tight">
        {signIn.title}
      </Typography>
      {signIn.bodyIntro && (
        <Typography className="mt-2 text-sm text-gray-600 dark:text-gray-400">
          {signIn.bodyIntro}
        </Typography>
      )}
      <div className="mt-2 flex items-baseline font-medium">
        <Typography>{signIn.haveAccountQuestion}</Typography>
        <Link className="ml-1" to="/sign-up">
          {signIn.signUpLink}
        </Link>
      </div>
    </div>
  );
}

export default SignInPageTitle;
