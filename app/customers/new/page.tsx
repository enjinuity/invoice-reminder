import Link from "next/link";
import { AppShell } from "@/components/app-shell";
import { createCustomer } from "@/app/customers/actions";
import { requireUser } from "@/lib/auth";

export default async function NewCustomerPage({ searchParams }: { searchParams: { error?: string } }) {
  await requireUser();

  return (
    <AppShell>
      <div className="mb-4 flex items-center justify-between">
        <h1 className="text-2xl font-bold">New customer</h1>
        <Link className="btn-secondary" href="/customers">
          Back
        </Link>
      </div>

      {searchParams.error && (
        <p className="mb-4 rounded-md bg-red-50 px-3 py-2 text-sm text-red-700">{searchParams.error}</p>
      )}

      <form action={createCustomer} className="card max-w-xl space-y-4">
        <div>
          <label className="label" htmlFor="name">
            Name
          </label>
          <input className="input" id="name" name="name" required type="text" />
        </div>

        <div>
          <label className="label" htmlFor="email">
            Email
          </label>
          <input className="input" id="email" name="email" type="email" />
        </div>

        <button className="btn-primary" type="submit">
          Save customer
        </button>
      </form>
    </AppShell>
  );
}
