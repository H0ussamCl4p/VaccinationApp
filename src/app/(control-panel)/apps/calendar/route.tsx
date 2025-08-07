import CalendarAppWrapper from "./components/views/CalendarAppView";
import { FuseRouteItemType } from "@fuse/utils/FuseUtils";

/**
 * The Calendar App Route.
 */
const route: FuseRouteItemType = {
  path: "apps/calendar",
  element: <CalendarAppWrapper />,
};

export default route;
