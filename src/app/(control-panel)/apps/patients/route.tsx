import { lazy } from "react";
import { FuseRouteItemType } from "@fuse/utils/FuseUtils";

const PatientsAppView = lazy(() => import("./components/PatientsAppView"));

const route: FuseRouteItemType = {
  path: "apps/patients",
  element: <PatientsAppView />,
};

export default route;
