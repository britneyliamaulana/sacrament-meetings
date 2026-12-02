import { loginAction } from "./actions";

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Bishopric Sign In",
  description: "Sign in to manage sacrament meeting programs.",
};

export default async function LoginPage({
  searchParams,
}: {
  searchParams: Promise<{ error?: string }>;
}) {
  const params = await searchParams;

  return (
    <main className="mx-auto w-full max-w-md flex-1 px-6 py-16">
      <h1 className="mb-2 text-3xl font-bold">Bishopric Sign In</h1>
      <p className="mb-8 text-stone-600">
        Sign in to manage sacrament meeting programs.
      </p>

      <form action={loginAction} className="space-y-5">
        <div>
          <label htmlFor="username" className="mb-1 block font-medium">
            Username
          </label>
          <input
            id="username"
            name="username"
            type="text"
            required
            autoComplete="username"
            className="w-full rounded-lg border border-stone-300 px-3 py-2"
          />
        </div>

        <div>
          <label htmlFor="password" className="mb-1 block font-medium">
            Password
          </label>
          <input
            id="password"
            name="password"
            type="password"
            required
            autoComplete="current-password"
            className="w-full rounded-lg border border-stone-300 px-3 py-2"
          />
        </div>

        {params.error === "InvalidCredentials" && (
          <p className="text-sm text-red-600" role="alert">
            Incorrect username or password.
          </p>
        )}

        <button
          type="submit"
          className="w-full rounded-lg bg-teal-800 px-4 py-3 font-semibold text-white hover:bg-teal-700"
        >
          Sign In
        </button>
      </form>
    </main>
  );
}