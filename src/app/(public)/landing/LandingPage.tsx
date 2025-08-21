import React from "react";
import LandingPageView from "./components/views/LandingPageView";

// Thin wrapper component (kept separate so route.tsx can stay simple and we could
// later inject loaders, error boundaries, or suspense without touching the view).
// The file was previously empty, which made the imported <LandingPage /> undefined
// and resulted in the landing route failing to render.
function LandingPage() {
  return <LandingPageView />;
}

export default LandingPage;
