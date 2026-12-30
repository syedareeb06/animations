import * as React from "react";
import { ArrowUpDown } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";

const INITIAL = [
  { id: "m5gr84i9", amount: 316, status: "success", email: "ken99@example.com" },
  { id: "3u1reuv4", amount: 242, status: "success", email: "abe45@example.com" },
  { id: "derv1ws0", amount: 837, status: "processing", email: "monserrat44@example.com" },
  { id: "5kma53ae", amount: 874, status: "success", email: "silas22@example.com" },
  { id: "bhqecj4p", amount: 721, status: "failed", email: "carmella@example.com" },
];

export default function DataTableDemo() {
  const [query, setQuery] = React.useState("");
  const [asc, setAsc] = React.useState(true);
  const rows = INITIAL
    .filter((r) => r.email.includes(query.toLowerCase()))
    .sort((a, b) => (asc ? a.amount - b.amount : b.amount - a.amount));

  return (
    <div className="w-full space-y-3 p-4">
      <div className="flex items-center justify-between gap-2">
        <Input placeholder="Filter emails..." value={query} onChange={(e) => setQuery(e.target.value)} className="max-w-xs h-8 text-xs" />
        <Button variant="outline" size="sm" onClick={() => setAsc((v) => !v)} className="h-8 text-xs">
          Amount <ArrowUpDown className="ml-1 h-3 w-3" />
        </Button>
      </div>
      <div className="rounded-md border">
        <Table>
          <TableHeader>
            <TableRow>
              <TableHead>Status</TableHead>
              <TableHead>Email</TableHead>
              <TableHead className="text-right">Amount</TableHead>
            </TableRow>
          </TableHeader>
          <TableBody>
            {rows.map((r) => (
              <TableRow key={r.id}>
                <TableCell className="capitalize">{r.status}</TableCell>
                <TableCell>{r.email}</TableCell>
                <TableCell className="text-right font-mono">${r.amount.toFixed(2)}</TableCell>
              </TableRow>
            ))}
          </TableBody>
        </Table>
      </div>
    </div>
  );
}
