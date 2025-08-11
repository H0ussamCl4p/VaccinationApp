import { lazy } from "react";
import { FuseRouteItemType } from "@fuse/utils/FuseUtils";
import authRoles from "@auth/authRoles";

const WelcomeDashboardAppView = lazy(
  () => import("./components/views/WelcomeDashboardAppView")
);

/**
 * Welcome Dashboard App Route
 */
const route: FuseRouteItemType = {
  path: "dashboards/welcome",
  element: <WelcomeDashboardAppView />,
  auth: authRoles.user, // requires at least 'user' (admin/staff/user)
};

export default route;
