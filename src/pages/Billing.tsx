import { useQuery } from "@tanstack/react-query";
import { restClient } from "../api/rest";

interface Invoice {
  id: string;
  amountDue: number;
  currency: string;
  status: string;
  dueDate: string;
}

export function Billing() {
  const { data, isLoading } = useQuery({
    queryKey: ["billing", "invoices"],
    queryFn: async () => {
      const res = await restClient.get<Invoice[]>("/v1/billing/invoices");
      return res.data;
    },
  });

  return (
    <div className="space-y-4">
      <h2 className="text-xl font-semibold">Billing</h2>
      {isLoading && <p className="text-gray-500">Loading…</p>}
      <table className="w-full text-sm">
        <thead>
          <tr className="text-left text-gray-500 border-b">
            <th className="py-2">Invoice</th>
            <th>Amount</th>
            <th>Status</th>
            <th>Due</th>
          </tr>
        </thead>
        <tbody>
          {data?.map((inv) => (
            <tr key={inv.id} className="border-b">
              <td className="py-2 font-mono text-xs">{inv.id}</td>
              <td>${(inv.amountDue / 100).toFixed(2)} {inv.currency.toUpperCase()}</td>
              <td>{inv.status}</td>
              <td className="text-gray-500">{inv.dueDate}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
