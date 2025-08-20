import { lazy } from "react";
import { FuseRouteItemType } from "@fuse/utils/FuseUtils";
import authRoles from "@auth/authRoles";

const VaccinesAppView = lazy(() => import("./components/VaccinesAppView"));

const route: FuseRouteItemType = {
  path: "apps/vaccines",
  auth: [...authRoles.admin, ...authRoles.root],
  element: <VaccinesAppView />,
};

export default route;
