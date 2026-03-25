import Link from "next/link";
import { formatCurrency } from "@/lib/utils";
import { StatusBadge } from "@/components/status-badge";
import type { InvoiceStatus } from "@/lib/types";

type Item = {
  id: string;
  title: string;
  customerName: string;
  amount: number;
  currency: string;
  dueDate: string;
  status: InvoiceStatus;
};

export function RecentInvoicesTable({ invoices }: { invoices: Item[] }) {
  return (
    <section className="card mt-6 overflow-x-auto">
      <div className="mb-3 flex items-center justify-between">
        <h2 className="text-lg font-semibold">Recent invoices</h2>
        <Link className="btn-secondary" href="/invoices">
          View all
        </Link>
      </div>

      <table className="min-w-full text-sm">
        <thead>
          <tr className="border-b border-slate-200 text-left text-slate-500">
            <th className="px-2 py-2">Title</th>
            <th className="px-2 py-2">Customer</th>
            <th className="px-2 py-2">Amount</th>
            <th className="px-2 py-2">Due</th>
            <th className="px-2 py-2">Status</th>
          </tr>
        </thead>
        <tbody>
          {invoices.map((invoice) => (
            <tr className="border-b border-slate-100" key={invoice.id}>
              <td className="px-2 py-2 font-medium">{invoice.title}</td>
              <td className="px-2 py-2">{invoice.customerName}</td>
              <td className="px-2 py-2">{formatCurrency(invoice.amount, invoice.currency)}</td>
              <td className="px-2 py-2">{new Date(invoice.dueDate).toLocaleDateString()}</td>
              <td className="px-2 py-2">
                <StatusBadge status={invoice.status} />
              </td>
            </tr>
          ))}
          {invoices.length === 0 && (
            <tr>
              <td className="px-2 py-8 text-center text-slate-500" colSpan={5}>
                No invoices yet.
              </td>
            </tr>
          )}
        </tbody>
      </table>
    </section>
  );
}
