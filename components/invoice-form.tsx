import type { InvoiceStatus } from "@/lib/types";

type Customer = {
  id: string;
  name: string;
};

type InvoiceValues = {
  customer_id?: string;
  title?: string;
  notes?: string | null;
  amount?: number;
  currency?: string;
  due_date?: string;
  status?: InvoiceStatus;
};

const statuses: InvoiceStatus[] = ["draft", "sent", "paid", "overdue"];

export function InvoiceForm({
  action,
  customers,
  values,
  submitLabel
}: {
  action: (formData: FormData) => void;
  customers: Customer[];
  values?: InvoiceValues;
  submitLabel: string;
}) {
  return (
    <form action={action} className="card max-w-2xl space-y-4">
      <div>
        <label className="label" htmlFor="customer_id">
          Customer
        </label>
        <select className="input" defaultValue={values?.customer_id || ""} id="customer_id" name="customer_id" required>
          <option disabled value="">
            Select customer
          </option>
          {customers.map((customer) => (
            <option key={customer.id} value={customer.id}>
              {customer.name}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label className="label" htmlFor="title">
          Title
        </label>
        <input className="input" defaultValue={values?.title || ""} id="title" name="title" required type="text" />
      </div>

      <div>
        <label className="label" htmlFor="notes">
          Notes
        </label>
        <textarea className="input min-h-24" defaultValue={values?.notes || ""} id="notes" name="notes" />
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="amount">
            Amount
          </label>
          <input
            className="input"
            defaultValue={values?.amount ?? ""}
            id="amount"
            min="0"
            name="amount"
            required
            step="0.01"
            type="number"
          />
        </div>

        <div>
          <label className="label" htmlFor="currency">
            Currency
          </label>
          <input
            className="input"
            defaultValue={values?.currency || "USD"}
            id="currency"
            maxLength={3}
            name="currency"
            required
            type="text"
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className="label" htmlFor="due_date">
            Due date
          </label>
          <input className="input" defaultValue={values?.due_date || ""} id="due_date" name="due_date" required type="date" />
        </div>

        <div>
          <label className="label" htmlFor="status">
            Status
          </label>
          <select className="input" defaultValue={values?.status || "draft"} id="status" name="status" required>
            {statuses.map((status) => (
              <option key={status} value={status}>
                {status}
              </option>
            ))}
          </select>
        </div>
      </div>

      <button className="btn-primary" type="submit">
        {submitLabel}
      </button>
    </form>
  );
}
