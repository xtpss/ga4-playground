import logoDark from "./logo-dark.svg";
import logoLight from "./logo-light.svg";

import { NavLink } from "react-router";
import type { Route } from "./+types/index";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "About this site" },
    { name: "description", content: "Powered by React Router" },
  ];
}

export default function () {
  return (
    <main className="flex items-center justify-center pb-16 pt-4 h-full">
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
