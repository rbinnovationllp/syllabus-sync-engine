import { createFileRoute } from "@tanstack/react-router";
// Retired: no regular-subject notification scans or database writes.
const retired = () =>
  Response.json(
    { status: "retired", message: "Regular planning notifications are no longer generated." },
    { status: 410 },
  );
export const Route = createFileRoute("/api/public/cron/notifications-tick")({
  server: { handlers: { POST: retired, GET: retired } },
});
