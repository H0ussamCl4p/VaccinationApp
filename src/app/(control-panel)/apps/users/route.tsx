import { lazy } from "react";
import { FuseRouteItemType } from "@fuse/utils/FuseUtils";

const UsersAppView = lazy(() => import("./components/UsersAppView"));

const route: FuseRouteItemType = {
  path: "apps/users",
  element: <UsersAppView />,
};

export default route;
