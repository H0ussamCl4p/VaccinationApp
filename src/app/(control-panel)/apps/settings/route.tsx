import { lazy } from "react";
import { Navigate, Outlet } from "react-router";
import { FuseRouteItemType } from "@fuse/utils/FuseUtils";
import authRoles from "@auth/authRoles";

const SettingsAppView = lazy(
  () => import("./components/views/SettingsAppView")
);
const AccountTabView = lazy(() => import("./components/views/AccountTabView"));
const SecurityTabView = lazy(
  () => import("./components/views/SecurityTabView")
);

/**
 * The Settings App Route.
 */
const Route: FuseRouteItemType = {
  path: "apps/settings",
  auth: [...authRoles.allAuthenticated],
  element: (
    <SettingsAppView>
      <Outlet />
    </SettingsAppView>
  ),
  children: [
    {
      path: "account",
      element: <AccountTabView />,
    },
    {
      path: "security",
      element: <SecurityTabView />,
    },
    {
      path: "",
      element: <Navigate to="account" />,
    },
  ],
};

export default Route;
