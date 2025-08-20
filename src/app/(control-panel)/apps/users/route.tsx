import { lazy } from "react";
import { FuseRouteItemType } from "@fuse/utils/FuseUtils";
import authRoles from "@auth/authRoles";

const UsersAppView = lazy(() => import("./components/UsersAppView"));

const route: FuseRouteItemType = {
  path: "apps/users",
  auth: [...authRoles.allAuthenticated],
  element: <UsersAppView />,
};

export default route;
