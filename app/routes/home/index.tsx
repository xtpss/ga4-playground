import { NavLink } from "react-router";
import type { Route } from "./+types/index";

export function meta(_args: Route.MetaArgs) {
  return [
    { title: "Welcome to GA4 playground!" },
    {
      name: "description",
      content: "This site is used to demonstrate GA4 integration!",
    },
  ];
}

export default function Page() {
  return (
    <div className="h-full w-full bg-stone-50 p-16">
      <div className="grid grid-cols-4 gap-8">
        <NavLink to="/about">
          <div className="h-full rounded-md bg-white p-8 shadow-md transition-colors hover:bg-stone-100 hover:shadow-sm">
            <h3 className="text-xl font-semibold">About</h3>
            <p>View site introduction.</p>
          </div>
        </NavLink>
        <NavLink to="/auth/login">
          <div className="h-full rounded-md bg-white p-8 shadow-md transition-colors hover:bg-stone-100 hover:shadow-sm">
            <h3 className="text-xl font-semibold">Login</h3>
            <p>To access your account, please login.</p>
          </div>
        </NavLink>
        <NavLink to="/auth/register">
          <div className="h-full rounded-md bg-white p-8 shadow-md transition-colors hover:bg-stone-100 hover:shadow-sm">
            <h3 className="text-xl font-semibold">Register</h3>
            <p>Create a new account.</p>
          </div>
        </NavLink>
      </div>
    </div>
  );
}
