import { createBrowserRouter } from "react-router-dom";
import { App } from "./App";
import { HomePage } from "../pages/HomePage";
import { ChainDemoPage } from "../pages/ChainDemoPage";
import { ToolXDemoPage } from "../pages/ToolXDemoPage";
import { ToolIconCenterDemoPage } from "../pages/ToolIconCenterDemoPage";
import { ToolInnerEdgeDemoPage } from "../pages/ToolInnerEdgeDemoPage";
import { ToolSlashDemoPage } from "../pages/ToolSlashDemoPage";
import { CombinedDemoPage } from "../pages/CombinedDemoPage";
import { RealisticDemoPage } from "../pages/RealisticDemoPage";

export const router = createBrowserRouter([
  {
    element: <App />,
    children: [
      { path: "/", element: <HomePage /> },
      { path: "/demo/chain", element: <ChainDemoPage /> },
      { path: "/demo/tool/x", element: <ToolXDemoPage /> },
      { path: "/demo/tool/icon-center", element: <ToolIconCenterDemoPage /> },
      { path: "/demo/tool/inner-edge", element: <ToolInnerEdgeDemoPage /> },
      { path: "/demo/tool/slash", element: <ToolSlashDemoPage /> },
      { path: "/demo/combined", element: <CombinedDemoPage /> },
      { path: "/demo/realistic", element: <RealisticDemoPage /> },
    ],
  },
]);
