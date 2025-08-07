import { lazy } from "react";
import { FuseRouteItemType } from "@fuse/utils/FuseUtils";

const WelcomeDashboardAppView = lazy(
  () => import("./components/views/WelcomeDashboardAppView")
);

/**
 * Welcome Dashboard App Route
 */
const route: FuseRouteItemType = {
  path: "dashboards/welcome",
  element: <WelcomeDashboardAppView />,
};

export default route;
