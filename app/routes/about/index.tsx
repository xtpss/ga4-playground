import { NavLink } from "react-router";
import type { Route } from "./+types/index";
import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";

export function meta(_args: Route.MetaArgs) {
  return [
    { title: "About this site" },
    { name: "description", content: "Powered by React Router" },
  ];
}

export default function Page() {
  return (
    <main className="flex h-full items-center justify-center pt-4 pb-16">
      <NavLink to="/">
        <div className="w-125 max-w-[100vw] p-4">
          <img
            src={logoLight}
            alt="React Router"
            className="block w-full dark:hidden"
          />
          <img
            src={logoDark}
            alt="React Router"
            className="hidden w-full dark:block"
          />
        </div>
      </NavLink>
    </main>
  );
}
