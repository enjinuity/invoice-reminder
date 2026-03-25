import { notFound } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { formatCurrency } from "@/lib/utils";

type PublicInvoice = {
  title: string;
  notes: string | null;
  amount: number;
  currency: string;
  due_date: string;
  status: "draft" | "sent" | "paid" | "overdue";
  customer_name: string;
};

async function markPaid(token: string) {
  "use server";

  const supabase = await createClient();
  await supabase.rpc("mark_public_invoice_paid", { p_token: token });
}

export default async function PublicPayPage({ params }: { params: { token: string } }) {
  const supabase = await createClient();

  const { data } = await supabase.rpc("get_public_invoice_by_token", { p_token: params.token });
  const invoice = (data?.[0] || null) as PublicInvoice | null;

  if (!invoice) notFound();

  const markPaidWithToken = markPaid.bind(null, params.token);

  return (
    <main className="min-h-screen bg-gradient-to-b from-white to-slate-100">
      <div className="container-app py-12">
        <div className="mx-auto max-w-xl rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
          <p className="text-xs font-semibold uppercase tracking-wider text-brand-600">Invoice Reminder</p>
          <h1 className="mt-2 text-2xl font-bold">{invoice.title}</h1>
          <p className="mt-1 text-sm text-slate-600">Billed to {invoice.customer_name}</p>

          <div className="mt-6 space-y-2 rounded-lg bg-slate-50 p-4 text-sm">
            <p>
              <span className="text-slate-500">Amount:</span>{" "}
              <span className="font-semibold">{formatCurrency(invoice.amount, invoice.currency)}</span>
            </p>
            <p>
              <span className="text-slate-500">Due date:</span> {new Date(invoice.due_date).toLocaleDateString()}
            </p>
            <p>
              <span className="text-slate-500">Status:</span> <span className="capitalize">{invoice.status}</span>
            </p>
          </div>

          {invoice.notes && <p className="mt-4 text-sm text-slate-700">{invoice.notes}</p>}

          {invoice.status !== "paid" ? (
            <form action={markPaidWithToken} className="mt-6">
              <button className="btn-primary w-full" type="submit">
                Mark as paid
              </button>
            </form>
          ) : (
            <p className="mt-6 rounded-md bg-emerald-50 px-3 py-2 text-center text-sm font-medium text-emerald-700">
              This invoice is already marked as paid.
            </p>
          )}
        </div>
      </div>
    </main>
  );
}
