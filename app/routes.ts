import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home.tsx"),
  route("queuing", "routes/queuing.tsx"),
  route("booking", "routes/booking.tsx"),
] satisfies RouteConfig;
