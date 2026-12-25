import { RippleEffect } from "./ripple-effect";
import { Button } from "@/components/ui/button";

export default function RippleEffectButton() {
  return (
    <RippleEffect>
      <img
        className="aspect-square max-w-80 object-cover"
        src="/images/products/list10.png"
        alt="..."
      />
    </RippleEffect>
  );
}
