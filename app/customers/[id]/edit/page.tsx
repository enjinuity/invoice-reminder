import Link from "next/link";
import { notFound } from "next/navigation";
import { AppShell } from "@/components/app-shell";
import { requireUser } from "@/lib/auth";
import { createClient } from "@/lib/supabase/server";
import { updateCustomer } from "@/app/customers/actions";

export default async function EditCustomerPage({
  params,
  searchParams
}: {
  params: { id: string };
  searchParams: { error?: string };
}) {
  const user = await requireUser();
  const supabase = await createClient();

  const { data: customer } = await supabase
    .from("customers")
    .select("id, name, email")
    .eq("id", params.id)
    .eq("user_id", user.id)
    .single();

  if (!customer) notFound();

  const updateWithId = updateCustomer.bind(null, customer.id);

  return (
    <AppShell>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">Edit customer</h1>
        <Link className="btn-secondary" href="/customers">
          Back
        </Link>
      </div>

      {searchParams.error && (
        <p className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{searchParams.error}</p>
      )}

      <form action={updateWithId} className="card max-w-xl space-y-4">
        <div>
          <label className="label" htmlFor="name">
            Name
          </label>
          <input className="input" defaultValue={customer.name} id="name" name="name" required type="text" />
        </div>

        <div>
          <label className="label" htmlFor="email">
            Email
          </label>
          <input className="input" defaultValue={customer.email || ""} id="email" name="email" type="email" />
        </div>

        <button className="btn-primary" type="submit">
          Update customer
        </button>
      </form>
    </AppShell>
  );
}
