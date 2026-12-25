import { PropertyCard } from "./components/property-card";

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
        imageUrl="https://images.unsplash.com/photo-1512917774080-9991f1c4c750?ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&q=80&w=500"
        dateAdded="12 Sep, 2026"
      />
    </div>
  );
}
