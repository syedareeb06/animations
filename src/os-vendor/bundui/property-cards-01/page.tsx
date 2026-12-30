import __s3 from '@/assets/sample-3.jpeg';
import __s4 from '@/assets/sample-4.jpeg';
import __s5 from '@/assets/sample-5.jpeg';
import __s6 from '@/assets/sample-6.jpeg';
import { PropertyCard } from "./property-card";

export default function Page() {
  return (
    <div className="mx-auto max-w-4xl space-y-6 px-4 py-10">
      <PropertyCard
        id="1123766545"
        name="Luxury Villa Estate"
        address="Abidjan Cocody, Riviera Golf, Ivory Coast"
        type="Villa"
        price="CFA 1 200 000 000"
        views={1243}
        likes={12}
        bedrooms={6}
        status="Pending"
        imageUrl={__s3}
        dateAdded="12 Sep, 2026"
      />
    </div>
  );
}
