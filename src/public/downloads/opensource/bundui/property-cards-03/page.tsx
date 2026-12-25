import { PropertyCard } from "./components/property-card";

const property = {
  id: "1",
  image:
    "https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=500",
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
