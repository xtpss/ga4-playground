import { type RouteConfig, index, route } from "@react-router/dev/routes";

export default [
  index("routes/home/index.tsx"),
  route("about", "routes/about/index.tsx"),
  route("auth/login", "routes/auth/login/index.tsx"),
  route("auth/register", "routes/auth/register/index.tsx"),
] satisfies RouteConfig;
