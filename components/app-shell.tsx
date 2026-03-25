import Link from "next/link";
import { createClient } from "@/lib/supabase/server";

export async function AppShell({ children }: { children: React.ReactNode }) {
  const supabase = await createClient();
  const {
    data: { user }
  } = await supabase.auth.getUser();

  return (
    <div className="min-h-screen bg-slate-50">
      <header className="border-b border-slate-200 bg-white">
        <div className="container-app flex h-16 items-center justify-between">
          <Link className="text-lg font-semibold text-slate-900" href="/dashboard">
            Invoice Reminder
          </Link>

          <nav className="flex items-center gap-2">
            <Link className="btn-secondary" href="/dashboard">
              Dashboard
            </Link>
            <Link className="btn-secondary" href="/customers">
              Customers
            </Link>
            <Link className="btn-secondary" href="/invoices">
              Invoices
            </Link>
            {user && (
              <form action="/api/logout" method="post">
                <button className="btn-secondary" type="submit">
                  Logout
                </button>
              </form>
            )}
          </nav>
        </div>
      </header>

      <main className="container-app py-6">{children}</main>
    </div>
  );
}
