import Button from "@mui/material/Button";
import FuseSvgIcon from "@fuse/core/FuseSvgIcon";
import JwtSignInForm from "@auth/services/jwt/components/JwtSignInForm";

function jwtSignInTab() {
  return (
    <div className="w-full">
      <JwtSignInForm />
    </div>
  );
}

export default jwtSignInTab;
