import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { deleteCustomer } from "@/app/customers/actions";

export default async function CustomersPage({ searchParams }: { searchParams: { error?: string } }) {
  const user = await requireUser();
  const supabase = await createClient();

  const { data: customers } = await supabase
    .from("customers")
    .select("id, name, email, created_at")
    .eq("user_id", user.id)
    .order("created_at", { ascending: false });

  return (
    <AppShell>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Customers</h1>
        <Link className="btn-primary" href="/customers/new">
          New customer
        </Link>
      </div>

      {searchParams.error && (
        <p className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{searchParams.error}</p>
      )}

      <div className="card overflow-x-auto">
        <table className="min-w-full text-sm">
          <thead>
            <tr className="border-b border-slate-200 text-left text-slate-500">
              <th className="px-2 py-2">Name</th>
              <th className="px-2 py-2">Email</th>
              <th className="px-2 py-2">Actions</th>
            </tr>
          </thead>
          <tbody>
            {(customers || []).map((customer) => (
              <tr className="border-b border-slate-100" key={customer.id}>
                <td className="px-2 py-2 font-medium">{customer.name}</td>
                <td className="px-2 py-2 text-slate-600">{customer.email || "-"}</td>
                <td className="px-2 py-2">
                  <div className="flex gap-2">
                    <Link className="btn-secondary" href={`/customers/${customer.id}/edit`}>
                      Edit
                    </Link>
                    <form action={deleteCustomer}>
                      <input name="customerId" type="hidden" value={customer.id} />
                      <button className="btn-secondary" type="submit">
                        Delete
                      </button>
                    </form>
                  </div>
                </td>
              </tr>
            ))}
            {(customers || []).length === 0 && (
              <tr>
                <td className="px-2 py-8 text-center text-slate-500" colSpan={3}>
                  No customers yet.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </AppShell>
  );
}
