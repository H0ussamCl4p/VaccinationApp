import { lazy } from "react";
import { FuseRouteItemType } from "@fuse/utils/FuseUtils";
import authRoles from "@auth/authRoles";

const UsersAppView = lazy(() => import("./components/UsersAppView"));

const route: FuseRouteItemType = {
  path: "apps/users",
  // Restricted: only admin & root (exclude plain user). Auth system normalizes backend ROLE_* to lowercase keys.
  auth: [...authRoles.admin, ...authRoles.root],
  element: <UsersAppView />,
};

export default route;
