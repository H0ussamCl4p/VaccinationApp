import { FuseRouteItemType } from "@fuse/utils/FuseUtils";
import LandingPage from "./LandingPage";

// Concise landing page replacement (Option B)
const routes: FuseRouteItemType[] = [
  {
    path: "", // index => '/'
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
  },
];

export default routes;
