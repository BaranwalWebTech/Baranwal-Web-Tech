
import { useAuth0 } from "@auth0/auth0-react";

export default function AdminLogin() {
  const { loginWithRedirect, isLoading, isAuthenticated, user } = useAuth0();

  if (isLoading) {
    return <div className="min-h-screen grid place-items-center">Loading...</div>;
  }

  if (isAuthenticated) {
    return (
      <main className="min-h-screen flex flex-col items-center justify-center gap-4 bg-slate-950 text-white">
        <h1 className="text-3xl font-bold">Welcome, {user?.name}</h1>
        <p>You are signed in. Your admin access will be checked next.</p>
      </main>
    );
  }

  return (
    <main className="min-h-screen flex items-center justify-center bg-slate-950 px-4">
      <section className="w-full max-w-md rounded-2xl border border-slate-700 bg-slate-900 p-8 text-white shadow-xl">
        <div className="mb-6 text-center">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-blue-400">
            Baranwal Web & Tech
          </p>
          <h1 className="text-3xl font-bold">Admin Login</h1>
          <p className="mt-2 text-sm text-slate-400">
            Sign in to access the administration panel.
          </p>
        </div>

        <button
          onClick={() =>
            loginWithRedirect({
              authorizationParams: {
                screen_hint: "login",
              },
            })
          }
          className="w-full rounded-lg bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700"
        >
          Sign in securely
        </button>

        <p className="mt-6 text-center text-xs text-slate-500">
          Authorized administrators only.
        </p>
      </section>
    </main>
  );
}
