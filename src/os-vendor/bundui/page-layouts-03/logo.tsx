import __s3 from '@/assets/sample-3.jpeg';
import __s4 from '@/assets/sample-4.jpeg';
import __s5 from '@/assets/sample-5.jpeg';
import __s6 from '@/assets/sample-6.jpeg';
import * as React from "react";
import Link from "@/os-shims/next-link";

export function Logo() {
  return (
    <Link href="#" className="flex gap-3">
      <img src={__s3} className="size-8 rounded-md" alt="" />
      <div
        data-logo="description"
        className="grid flex-1 text-left text-sm leading-tight md:hidden">
        <span className="truncate font-medium">Acme Inc</span>
        <span className="truncate text-xs">Enterprise</span>
      </div>
    </Link>
  );
}
