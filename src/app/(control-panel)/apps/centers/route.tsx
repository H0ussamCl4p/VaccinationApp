import { lazy } from "react";
import { FuseRouteItemType } from "@fuse/utils/FuseUtils";
import authRoles from "@auth/authRoles";

const CentersAppView = lazy(() => import("./components/CentersAppView"));

const route: FuseRouteItemType = {
  path: "apps/centers",
  auth: [...authRoles.admin, ...authRoles.root],
  element: <CentersAppView />,
};

export default route;
