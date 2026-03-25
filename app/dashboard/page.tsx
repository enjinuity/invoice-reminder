import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { RecentInvoicesTable } from "@/components/recent-invoices";
import { StatCards } from "@/components/stat-cards";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";

export default async function DashboardPage() {
  const user = await requireUser();
  const supabase = await createClient();

  const monthStart = new Date();
  monthStart.setDate(1);
  monthStart.setHours(0, 0, 0, 0);

  const [{ data: invoices }, { data: recent }] = await Promise.all([
    supabase
      .from("invoices")
      .select("amount, currency, status, updated_at")
      .eq("user_id", user.id),
    supabase
      .from("invoices")
      .select("id, title, amount, currency, due_date, status, customers(name)")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false })
      .limit(8)
  ]);

  const baseCurrency = invoices?.[0]?.currency || "USD";

  const unpaidTotal = (invoices || [])
    .filter((invoice) => invoice.status !== "paid")
    .reduce((sum, invoice) => sum + Number(invoice.amount), 0);

  const overdueCount = (invoices || []).filter((invoice) => invoice.status === "overdue").length;

  const paidThisMonth = (invoices || [])
    .filter((invoice) => invoice.status === "paid" && new Date(invoice.updated_at) >= monthStart)
    .reduce((sum, invoice) => sum + Number(invoice.amount), 0);

  const recentRows = (recent || []).map((invoice) => ({
    id: invoice.id,
    title: invoice.title,
    customerName: (invoice.customers as { name: string } | null)?.name || "-",
    amount: Number(invoice.amount),
    currency: invoice.currency,
    dueDate: invoice.due_date,
    status: invoice.status
  }));

  return (
    <AppShell>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Dashboard</h1>
        <div className="flex gap-2">
          <Link className="btn-secondary" href="/customers/new">
            Add customer
          </Link>
          <Link className="btn-primary" href="/invoices/new">
            New invoice
          </Link>
        </div>
      </div>

      <StatCards
        currency={baseCurrency}
        overdueCount={overdueCount}
        paidThisMonth={paidThisMonth}
        unpaidTotal={unpaidTotal}
      />

      <RecentInvoicesTable invoices={recentRows} />
    </AppShell>
  );
}
