
import Link from "next/link";
import { Building2, Plus, ArrowRight } from "lucide-react";

import {
  getMyPropertiesAction,
  type Property,
} from "../_actions/propertyActions";
import PropertyCard from "../_components/PropertyCard";

export const dynamic = "force-dynamic";

export default async function LandlordPropertiesPage() {
  const result = await getMyPropertiesAction();

  const properties: Property[] =
    result.success && Array.isArray(result.data) ? result.data : [];

  return (
    <main className="min-h-screen bg-muted/30 pb-16">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              My Properties
            </h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Manage, edit, or delete your listed rental properties.
            </p>
          </div>

          <Link
            href="/landlord/properties/create"
            className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-4 py-2.5 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:opacity-90"
          >
            <Plus className="h-4 w-4" />
            Add New Property
          </Link>
        </div>

        
        {!result.success && (
          <div className="mb-6 rounded-2xl border border-destructive/30 bg-destructive/10 p-5">
            <h2 className="font-semibold text-destructive">
              Failed to load properties
            </h2>
            <p className="mt-1 text-sm text-destructive/80">
              {result.message || "Something went wrong while fetching properties."}
            </p>
          </div>
        )}

       
        {properties.length === 0 ? (
          <div className="rounded-3xl border bg-background px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted">
              <Building2 className="h-8 w-8 text-muted-foreground" />
            </div>

            <h3 className="mt-5 text-lg font-semibold">No properties found</h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
              You haven't listed any properties yet. Get started by adding your first rental asset.
            </p>

            <Link
              href="/landlord/properties/create"
              className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground transition-all hover:opacity-90"
            >
              <Plus className="h-4 w-4" />
              Add Your First Property
            </Link>
          </div>
        ) : (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {properties.map((property) => (
              <PropertyCard key={property.id} property={property} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}