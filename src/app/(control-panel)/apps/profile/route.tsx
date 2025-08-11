import { lazy } from "react";
import { FuseRouteItemType } from "@fuse/utils/FuseUtils";
import authRoles from "@auth/authRoles";

const ProfileAppView = lazy(() => import("./components/view/ProfileAppView"));

/**
 * The Profile App Route.
 */
const Route: FuseRouteItemType = {
  path: "apps/profile",
  auth: authRoles.user,
  element: <ProfileAppView />,
};

export default Route;
