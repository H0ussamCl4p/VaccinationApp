// Dynamically import all *Route.tsx files from the app folder
import { FuseRouteConfigType, FuseRoutesType } from "@fuse/utils/FuseUtils";
import { Navigate } from "react-router";
import FuseLoading from "@fuse/core/FuseLoading";
import ErrorBoundary from "@fuse/utils/ErrorBoundary";
import { layoutConfigOnlyMain } from "./layoutConfigTemplates";
import settingsConfig from "./settingsConfig";
import App from "@/app/App";
// Landing should always be the first page (index) regardless of auth state.

const namedRouteConfigModules: Record<string, unknown> = import.meta.glob(
  "/src/app/**/*Route.tsx",
  {
    eager: true,
  }
);

const routeConfigModules: Record<string, unknown> = import.meta.glob(
  "/src/app/**/route.tsx",
  {
    eager: true,
  }
);

const allConfigModules = { ...namedRouteConfigModules, ...routeConfigModules };

let mainRoutes: FuseRouteConfigType[] = Object.keys(allConfigModules)
  .map((modulePath) => {
    const moduleConfigs = (
      allConfigModules[modulePath] as {
        default: FuseRouteConfigType | FuseRouteConfigType[];
      }
    ).default;
    return Array.isArray(moduleConfigs) ? moduleConfigs : [moduleConfigs];
  })
  .flat();

// Ensure landing index route (path '' with element LandingPage) is first to claim '/'
mainRoutes = [
  ...mainRoutes.filter(
    (r: any) =>
      r?.path === "" &&
      /LandingPage/i.test(String((r as any)?.element?.type?.name || ""))
  ),
  ...mainRoutes.filter(
    (r: any) =>
      !(
        r?.path === "" &&
        /LandingPage/i.test(String((r as any)?.element?.type?.name || ""))
      )
  ),
];

const routes: FuseRoutesType = [
  {
    path: "/",
    element: <App />,
    errorElement: <ErrorBoundary />,
    children: [
      // Root now renders landing directly (landing route config should define its own path="" or "/")
      ...mainRoutes,
      {
        path: "loading",
        element: <FuseLoading />,
        settings: { layout: layoutConfigOnlyMain },
      },
    ],
  },
  {
    path: "*",
    element: <Navigate to="/404" />,
  },
];

export default routes;
