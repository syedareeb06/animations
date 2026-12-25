import { Badge } from "@/components/ui/badge";

import { OrderItems } from "./order-items";
import { OrderSummary } from "./order-summary";

export default function Page() {
  return (
    <div className="bg-background min-h-screen p-4 md:p-8">
      <div className="mx-auto max-w-4xl space-y-6">
        <header className="space-y-2">
          <div className="flex flex-wrap items-center gap-3">
            <h1 className="text-2xl font-semibold">Order ID: #430011564329</h1>
            <Badge
              variant="secondary"
              className="bg-orange-100 text-orange-800 hover:bg-orange-100">
              Payment pending
            </Badge>
            <Badge variant="destructive">Unfulfilled</Badge>
          </div>
          <p className="text-muted-foreground text-sm">
            January 12, 2024 at 10:30 pm from Draft Orders
          </p>
        </header>

        <OrderItems />

        <OrderSummary subtotal={30.0} discount={2.0} shipping={0.0} total={28.0} paidAmount={0.0} />
      </div>
    </div>
  );
}
