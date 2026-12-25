import { ArrowRightIcon, Info } from "lucide-react";

import { Button } from "@/components/ui/button";
import { Tooltip, TooltipContent, TooltipProvider, TooltipTrigger } from "@/components/ui/tooltip";

import { CartListItem } from "./cart-item";
import { cartItems } from "./data";
import { Separator } from "@/components/ui/separator";

export default function ShoppingCart() {
  return (
    <section className="py-12 lg:py-20">
      <div className="container mx-auto px-4">
        <header className="mb-4">
          <h1 className="font-heading text-3xl">Shopping Cart</h1>
        </header>

        <Separator />

        <div className="mt-6 grid items-start gap-4 lg:grid-cols-3 lg:gap-6">
          <div className="space-y-3 lg:col-span-2">
            {cartItems.map((item, key) => (
              <CartListItem key={key} item={item} />
            ))}
          </div>

          {/* Order Summary */}
          <div className="bg-muted/50 flex h-full flex-col space-y-6 rounded-lg p-6">
            <div className="space-y-4">
              <h2 className="font-semibold">Order summary</h2>

              <div className="flex justify-between text-sm">
                <p>Subtotal</p>
                <p className="font-medium">$255.00</p>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <p>Shipping estimate</p>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="text-muted-foreground ml-1 size-3" />
                      </TooltipTrigger>
                      <TooltipContent>Delivery in 10 days is planned.</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <p className="font-medium">$5.00</p>
              </div>

              <div className="flex items-center justify-between text-sm">
                <div className="flex items-center">
                  <p>Tax estimate</p>
                  <TooltipProvider>
                    <Tooltip>
                      <TooltipTrigger>
                        <Info className="text-muted-foreground ml-1 size-3" />
                      </TooltipTrigger>
                      <TooltipContent>There is a country specific taxation system.</TooltipContent>
                    </Tooltip>
                  </TooltipProvider>
                </div>
                <p className="font-medium">$4.50</p>
              </div>

              <div className="flex justify-between border-t border-gray-200 pt-4 text-sm font-medium">
                <p>Order total</p>
                <p>$264.50</p>
              </div>
            </div>

            <div className="mt-auto">
              <Button className="w-full">Checkout</Button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
