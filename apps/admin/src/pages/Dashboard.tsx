import StatCard from "../components/ui/StatCard";
import { Table, T, Th, Td } from "../components/ui/Table";

export default function Dashboard() {
  const recent = [
    { id: "ORD-1007", customer: "Ali R.", total: 23.5, status: "preparing" },
    { id: "ORD-1008", customer: "Sara T.", total: 16.0, status: "pending" },
    { id: "ORD-1010", customer: "Zain A.", total: 32.9, status: "delivering" },
  ];

  return (
    <div className="space-y-6">
      <h1 className="text-xl font-semibold">Dashboard</h1>

      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <StatCard title="Today’s Orders" value="42" hint="+8 vs yesterday" />
        <StatCard title="Revenue" value="£612.40" hint="incl. delivery" />
        <StatCard title="Avg. Prep Time" value="17m" accent="neutral" />
        <StatCard title="Active Drivers" value="3" />
      </div>

      <div className="space-y-3">
        <h2 className="text-sm text-zinc-400">Recent Orders</h2>
        <Table>
          <T>
            <thead>
              <tr>
                <Th>Order</Th><Th>Customer</Th><Th>Total</Th><Th>Status</Th>
              </tr>
            </thead>
            <tbody>
              {recent.map(r => (
                <tr key={r.id} className="hover:bg-zinc-900/50">
                  <Td>{r.id}</Td>
                  <Td>{r.customer}</Td>
                  <Td>£{r.total.toFixed(2)}</Td>
                  <Td className="capitalize">{r.status}</Td>
                </tr>
              ))}
            </tbody>
          </T>
        </Table>
      </div>
    </div>
  );
}