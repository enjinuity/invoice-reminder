import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { InvoiceForm } from "@/components/invoice-form";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { updateInvoice } from "@/app/invoices/actions";

export default async function EditInvoicePage({
  params,
  searchParams
}: {
  params: { id: string };
  searchParams: { error?: string };
}) {
  const user = await requireUser();
  const supabase = await createClient();

  const [{ data: customers }, { data: invoice }] = await Promise.all([
    supabase.from("customers").select("id, name").eq("user_id", user.id).order("name", { ascending: true }),
    supabase
      .from("invoices")
      .select("id, customer_id, title, notes, amount, currency, due_date, status")
      .eq("id", params.id)
      .eq("user_id", user.id)
      .single()
  ]);

  if (!invoice) notFound();

  const updateWithId = updateInvoice.bind(null, invoice.id);

  return (
    <AppShell>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Edit invoice</h1>
        <Link className="btn-secondary" href="/invoices">
          Back
        </Link>
      </div>

      {searchParams.error && (
        <p className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{searchParams.error}</p>
      )}

      <InvoiceForm
        action={updateWithId}
        customers={customers || []}
        submitLabel="Update invoice"
        values={{
          customer_id: invoice.customer_id,
          title: invoice.title,
          notes: invoice.notes,
          amount: invoice.amount,
          currency: invoice.currency,
          due_date: invoice.due_date,
          status: invoice.status
        }}
      />
    </AppShell>
  );
}
