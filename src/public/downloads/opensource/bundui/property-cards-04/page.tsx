import { PropertyCard } from "./components/property-card";

export default function Page() {
  return (
    <div className="mx-auto space-y-6 px-4 py-10 sm:w-[450px]">
      <PropertyCard
        title="Emerald Bay Residences"
        image="https://images.unsplash.com/photo-1592595896551-12b371d546d5?q=80&w=2000&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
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
