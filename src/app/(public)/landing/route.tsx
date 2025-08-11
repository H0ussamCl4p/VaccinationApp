import { FuseRouteItemType } from "@fuse/utils/FuseUtils";
import { lazy } from "react";

const LandingPageView = lazy(
  () => import("./components/views/LandingPageView")
);

/**
 * Public landing page route.
 */
const route: FuseRouteItemType = {
  path: "landing",
  element: <LandingPageView />,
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
