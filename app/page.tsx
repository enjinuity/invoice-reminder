import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export default async function HomePage() {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  return (
    <main className="min-h-screen bg-gradient-to-b from-brand-50 via-white to-slate-100">
      <div className="container-app flex min-h-screen flex-col items-center justify-center">
        <div className="card max-w-xl text-center">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">Invoice Reminder</p>
          <h1 className="mt-2 text-3xl font-bold">Send and track invoices without complexity</h1>
          <p className="mt-3 text-slate-600">
            Lightweight SaaS starter built with Next.js, Tailwind and Supabase.
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            {user ? (
              <Link className="btn-primary" href="/dashboard">
                Go to Dashboard
              </Link>
            ) : (
              <>
                <Link className="btn-primary" href="/auth/sign-up">
                  Create account
                </Link>
                <Link className="btn-secondary" href="/auth/sign-in">
                  Sign in
                </Link>
              </>
            )}
          </div>
        </div>
      </div>
    </main>
  );
}
