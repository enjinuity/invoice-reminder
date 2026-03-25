import Link from "next/link";
import { signUp } from "@/app/auth/actions";

export default function SignUpPage({ searchParams }: { searchParams: { error?: string } }) {
  return (
    <main className="min-h-screen bg-slate-50">
      <div className="container-app flex min-h-screen items-center justify-center">
        <div className="card w-full max-w-md">
          <h1 className="text-2xl font-bold">Create account</h1>
          <p className="mt-1 text-sm text-slate-600">Start tracking your invoices.</p>

          {searchParams.error && (
            <p className="mt-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{searchParams.error}</p>
          )}

          <form action={signUp} className="mt-4 space-y-4">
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
              Create account
            </button>
          </form>

          <p className="mt-4 text-sm text-slate-600">
            Already registered?{" "}
            <Link className="font-medium text-brand-700" href="/auth/sign-in">
              Sign in
            </Link>
          </p>
        </div>
      </div>
    </main>
  );
}
