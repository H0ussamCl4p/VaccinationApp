import { lazy } from "react";
import { FuseRouteItemType } from "@fuse/utils/FuseUtils";
import authRoles from "@auth/authRoles";

const PatientsAppView = lazy(() => import("./components/PatientsAppView"));

const route: FuseRouteItemType = {
  path: "apps/patients",
  auth: [...authRoles.allAuthenticated],
  element: <PatientsAppView />,
};

export default route;
