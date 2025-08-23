import { Table, T, Th, Td } from "../components/ui/Table";
export default function Orders() {
  const rows = [
    { id: "ORD-1001", customer: "Ali R.", total: 23.5, status: "preparing" },
    { id: "ORD-1002", customer: "Sara T.", total: 16.0, status: "pending" },
  ];
  return (
    <div className="space-y-4">
      <h1 className="text-xl font-bold">Orders</h1>
      <Table>
        <T>
          <thead><tr><Th>ID</Th><Th>Customer</Th><Th>Total</Th><Th>Status</Th></tr></thead>
          <tbody>
            {rows.map(r => (
              <tr key={r.id}>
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
  );
}