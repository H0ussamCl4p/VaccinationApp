import { FuseRouteItemType } from "@fuse/utils/FuseUtils";
import LandingPage from "./LandingPage";

// Concise landing page replacement (Option B)
const route: FuseRouteItemType = {
  path: "landing",
  element: <LandingPage />,
  auth: null,
  settings: {
    layout: {
      config: {
        navbar: { display: false },
        toolbar: { display: false },
        footer: { display: false },
        leftSidePanel: { display: false },
        rightSidePanel: { display: false },
      },
    },
  },
};

export default route;
