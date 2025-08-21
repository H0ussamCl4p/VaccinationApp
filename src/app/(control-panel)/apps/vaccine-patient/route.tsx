import VaccinePatientAppView from "./VaccinePatientAppView";
import { FuseRouteItemType } from "@fuse/utils/FuseUtils";

const route: FuseRouteItemType = {
  path: "/apps/vaccine-patient",
  element: <VaccinePatientAppView />,
  auth: null,
  // You can add icon, breadcrumb, etc. here if needed
};

export default route;
