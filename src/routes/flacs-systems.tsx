import { createFileRoute, Outlet } from "@tanstack/react-router";
export const Route = createFileRoute("/flacs-systems")({ component: FlacsSystemsLayout });
function FlacsSystemsLayout() { return <Outlet />; }