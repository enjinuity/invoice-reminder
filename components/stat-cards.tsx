import { formatCurrency } from "@/lib/utils";

type Props = {
  unpaidTotal: number;
  overdueCount: number;
  paidThisMonth: number;
  currency: string;
};

export function StatCards({ unpaidTotal, overdueCount, paidThisMonth, currency }: Props) {
  return (
    <section className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
      <div className="card">
        <p className="text-sm text-slate-500">Unpaid total</p>
        <p className="mt-2 text-2xl font-bold">{formatCurrency(unpaidTotal, currency)}</p>
      </div>
      <div className="card">
        <p className="text-sm text-slate-500">Overdue count</p>
        <p className="mt-2 text-2xl font-bold">{overdueCount}</p>
      </div>
      <div className="card">
        <p className="text-sm text-slate-500">Paid this month</p>
        <p className="mt-2 text-2xl font-bold">{formatCurrency(paidThisMonth, currency)}</p>
      </div>
    </section>
  );
}
