import __s3 from '@/assets/sample-3.jpeg';
import __s4 from '@/assets/sample-4.jpeg';
import __s5 from '@/assets/sample-5.jpeg';
import __s6 from '@/assets/sample-6.jpeg';
import { PropertyCard } from "./property-card";

const property = {
  id: "1",
  image:
    __s3,
  name: "Emerald Bay Residences",
  location: "Gunungkidul, Yogyakarta",
  price: 250000,
  bedrooms: 8,
  bathrooms: 2.5,
  area: 410
};

export default function Home() {
  return (
    <div className="mx-auto space-y-6 px-4 py-10 sm:w-[400px]">
      <PropertyCard key={property.id} property={property} />
    </div>
  );
}
