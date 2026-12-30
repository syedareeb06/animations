import * as React from "react";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const ROWS = [
  { name: "Analytics Engine", owner: "Alex", tier: "Pro", users: 1240 },
  { name: "Billing Service", owner: "Sam", tier: "Enterprise", users: 892 },
  { name: "Edge Cache", owner: "Maya", tier: "Starter", users: 540 },
  { name: "Audit Log", owner: "Liam", tier: "Pro", users: 318 },
];

export default function DataTable03Demo() {
  const [q, setQ] = React.useState("");
  const filtered = ROWS.filter((r) => r.name.toLowerCase().includes(q.toLowerCase()));
  return (
    <div className="w-full space-y-3 p-4">
      <Input placeholder="Search services..." value={q} onChange={(e) => setQ(e.target.value)} className="max-w-xs h-8 text-xs" />
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Service</TableHead>
              <TableHead>Owner</TableHead>
              <TableHead>Tier</TableHead>
              <TableHead className="text-right">Users</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {filtered.map((r) => (
              <TableRow key={r.name}>
                <TableCell className="font-medium">{r.name}</TableCell>
                <TableCell>{r.owner}</TableCell>
                <TableCell><Badge variant="secondary">{r.tier}</Badge></TableCell>
                <TableCell className="text-right font-mono">{r.users.toLocaleString()}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
