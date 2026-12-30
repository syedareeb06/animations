import __s3 from '@/assets/sample-3.jpeg';
import __s4 from '@/assets/sample-4.jpeg';
import __s5 from '@/assets/sample-5.jpeg';
import __s6 from '@/assets/sample-6.jpeg';
import { RippleEffect } from "./ripple-effect";
import { Button } from "@/components/ui/button";

export default function RippleEffectButton() {
  return (
    <RippleEffect>
      <img
        className="aspect-square max-w-80 object-cover"
        src={__s3}
        alt="..."
      />
    </RippleEffect>
  );
}
