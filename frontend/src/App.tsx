import { RouterProvider } from "@tanstack/react-router";
import { Analytics } from "@vercel/analytics/react";
import { getRouter } from "./router";

const router = getRouter();
const isVercel = typeof window !== "undefined" && window.location.hostname.endsWith(".vercel.app");

export function App() {
  return (
    <>
      <RouterProvider router={router} />
      {isVercel && <Analytics />}
    </>
  );
}
