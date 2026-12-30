import __s3 from '@/assets/sample-3.jpeg';
import __s4 from '@/assets/sample-4.jpeg';
import __s5 from '@/assets/sample-5.jpeg';
import __s6 from '@/assets/sample-6.jpeg';
import { PropertyCard } from "./property-card";

const property = {
  id: "1",
  image:
    __s3,
  price: 231599,
  type: "Apartment for sale",
  address: "1110/410 Elizabeth Street",
  city: "Melbourne VIC",
  postcode: "3000",
  bedrooms: 2,
  bathrooms: 1,
  sqft: 1440
};

export default function Home() {
  return (
    <div className="mx-auto space-y-6 px-4 py-10 sm:w-[400px]">
      <PropertyCard key={property.id} property={property} />
    </div>
  );
}
