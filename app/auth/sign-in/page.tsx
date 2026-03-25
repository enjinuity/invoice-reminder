import Link from "next/link";
import { signIn } from "@/app/auth/actions";

export default function SignInPage({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="container-app flex min-h-screen items-center justify-center">
        <div className="card w-full max-w-md">
          <h1 className="text-2xl font-bold">Sign in</h1>
          <p className="mt-1 text-sm text-slate-600">Welcome back to Invoice Reminder.</p>

          {searchParams.error && (
            <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{searchParams.error}</p>
          )}

          <form action={signIn} className="mt-4 space-y-4">
            <div>
              <label className="label" htmlFor="email">
                Email
              </label>
              <input className="input" id="email" name="email" required type="email" />
            </div>
            <div>
              <label className="label" htmlFor="password">
                Password
              </label>
              <input className="input" id="password" minLength={6} name="password" required type="password" />
            </div>
            <button className="btn-primary w-full" type="submit">
              Sign in
            </button>
          </form>

          <p className="mt-4 text-sm text-slate-600">
            No account yet?{" "}
            <Link className="font-medium text-brand-700" href="/auth/sign-up">
              Create one
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
