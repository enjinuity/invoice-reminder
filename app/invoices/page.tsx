import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { StatusBadge } from "@/components/status-badge";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { formatCurrency } from "@/lib/utils";
import { deleteInvoice } from "@/app/invoices/actions";

export default async function InvoicesPage({ searchParams }: { searchParams: { error?: string } }) {
  const user = await requireUser();
  const supabase = await createClient();

  const { data: invoices } = await supabase
    .from("invoices")
    .select("id, title, amount, currency, due_date, status, customers(name)")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <AppShell>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Invoices</h1>
        <Link className="btn-primary" href="/invoices/new">
          New invoice
        </Link>
      </div>

      {searchParams.error && (
        <p className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{searchParams.error}</p>
      )}

      <div className="card overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-slate-500">
              <th className="px-2 py-2">Title</th>
              <th className="px-2 py-2">Customer</th>
              <th className="px-2 py-2">Amount</th>
              <th className="px-2 py-2">Due</th>
              <th className="px-2 py-2">Status</th>
              <th className="px-2 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {(invoices || []).map((invoice) => {
              const customerName = (invoice.customers as { name: string } | null)?.name || "-";

              return (
                <tr className="border-b border-slate-100" key={invoice.id}>
                  <td className="px-2 py-2 font-medium">{invoice.title}</td>
                  <td className="px-2 py-2">{customerName}</td>
                  <td className="px-2 py-2">{formatCurrency(invoice.amount, invoice.currency)}</td>
                  <td className="px-2 py-2">{new Date(invoice.due_date).toLocaleDateString()}</td>
                  <td className="px-2 py-2">
                    <StatusBadge status={invoice.status} />
                  </td>
                  <td className="px-2 py-2">
                    <div className="flex gap-2">
                      <Link className="btn-secondary" href={`/invoices/${invoice.id}/edit`}>
                        Edit
                      </Link>
                      <form action={deleteInvoice}>
                        <input name="invoiceId" type="hidden" value={invoice.id} />
                        <button className="btn-secondary" type="submit">
                          Delete
                        </button>
                      </form>
                    </div>
                  </td>
                </tr>
              );
            })}
            {(invoices || []).length === 0 && (
              <tr>
                <td className="px-2 py-8 text-center text-slate-500" colSpan={6}>
                  No invoices yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
