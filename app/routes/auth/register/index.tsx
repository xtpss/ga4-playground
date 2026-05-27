import { useNavigate } from "react-router";
import type { Route } from "./+types/index";

export function meta(_args: Route.MetaArgs) {
  return [
    { title: "Register | GA4 playground!" },
    {
      name: "description",
      content: "Register to create a new account.",
    },
  ];
}

export default function Page() {
  const navigate = useNavigate();

  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    navigate("/");
  };

  return (
    <div className="h-full w-full bg-stone-50 p-16">
      <div className="grid h-full grid-cols-4 items-center gap-8">
        <form
          className="col-span-2 col-start-2 rounded-md bg-white p-8 shadow-md"
          name="register"
          onSubmit={handleSubmit}
        >
          <h3 className="mb-4 text-xl font-semibold">Register</h3>
          <div className="mb-4">
            <label className="mb-1 block text-sm font-medium" htmlFor="email">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Enter your email"
            />
          </div>
          <div className="mb-4">
            <label
              className="mb-1 block text-sm font-medium"
              htmlFor="password"
            >
              Password
            </label>
            <input
              type="password"
              id="password"
              className="w-full rounded-md border border-gray-300 p-2 focus:ring-2 focus:ring-blue-500 focus:outline-none"
              placeholder="Enter your password"
            />
          </div>
          <button
            type="submit"
            className="w-full rounded-md bg-blue-500 px-4 py-2 text-white transition-colors hover:bg-blue-600"
          >
            Register
          </button>
        </form>
      </div>
    </div>
  );
}
