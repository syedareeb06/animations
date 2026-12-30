import __s3 from '@/assets/sample-3.jpeg';
import __s4 from '@/assets/sample-4.jpeg';
import __s5 from '@/assets/sample-5.jpeg';
import __s6 from '@/assets/sample-6.jpeg';
import { PropertyCard } from "./property-card";

export default function Page() {
  return (
    <div className="mx-auto space-y-6 px-4 py-10 sm:w-[450px]">
      <PropertyCard
        title="Emerald Bay Residences"
        image={__s3}
        price="$1,000,000"
        address="12 Colinda Street, Toronto, Canada"
        bedrooms={4}
        bathrooms={2}
        parking={1}
        propertyType="House"
        rating={4.8}
        reviewCount={120}
      />
    </div>
  );
}
