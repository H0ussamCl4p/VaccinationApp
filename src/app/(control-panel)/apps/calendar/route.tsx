import CalendarAppWrapper from "./components/views/CalendarAppView";
import { FuseRouteItemType } from "@fuse/utils/FuseUtils";

/**
 * The Calendar App Route.
 */
// Removed auth role restriction to simplify after label feature removal
const route: FuseRouteItemType = {
  path: "apps/calendar",
  element: <CalendarAppWrapper />,
};

export default route;
