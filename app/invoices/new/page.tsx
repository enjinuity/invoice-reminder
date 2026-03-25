import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { InvoiceForm } from "@/components/invoice-form";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { createInvoice } from "@/app/invoices/actions";

export default async function NewInvoicePage({ searchParams }: { searchParams: { error?: string } }) {
  const user = await requireUser();
  const supabase = await createClient();

  const { data: customers } = await supabase
    .from("customers")
    .select("id, name")
    .eq("user_id", user.id)
    .order("name", { ascending: true });

  return (
    <AppShell>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">New invoice</h1>
        <Link className="btn-secondary" href="/invoices">
          Back
        </Link>
      </div>

      {searchParams.error && (
        <p className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{searchParams.error}</p>
      )}

      {(customers || []).length === 0 ? (
        <div className="card max-w-2xl">
          <p className="text-sm text-slate-700">Create at least one customer before adding an invoice.</p>
          <Link className="btn-primary mt-4" href="/customers/new">
            Add customer
          </Link>
        </div>
      ) : (
        <InvoiceForm action={createInvoice} customers={customers || []} submitLabel="Save invoice" />
      )}
    </AppShell>
  );
}
