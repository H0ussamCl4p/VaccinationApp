import CalendarAppWrapper from "./components/views/CalendarAppView";
import { FuseRouteItemType } from "@fuse/utils/FuseUtils";

/**
 * The Calendar App Route.
 */
import authRoles from "@auth/authRoles";
const route: FuseRouteItemType = {
  path: "apps/calendar",
  auth: authRoles.user,
  element: <CalendarAppWrapper />,
};

export default route;
