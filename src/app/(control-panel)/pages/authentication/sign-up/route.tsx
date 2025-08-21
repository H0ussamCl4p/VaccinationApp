import { FuseRouteItemType } from "@fuse/utils/FuseUtils";
import { Navigate } from "react-router";

// Simplified: redirect all legacy variant URLs to the unified public /sign-up route.
const route: FuseRouteItemType = {
  path: "pages/authentication/sign-up",
  element: <Navigate to="/sign-up" replace />,
};

export default route;
