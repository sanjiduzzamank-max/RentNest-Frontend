import Link from "next/link";
import {
  Building2,
  MapPin,
  BedDouble,
  Bath,
  ArrowRight,
  Search,
} from "lucide-react";

import {
  getAllPropertiesAction,
} from "../../landlord/_actions/propertyActions";

import type {
  Property,
} from "../../landlord/_actions/propertyActions";

export const dynamic = "force-dynamic";

export default async function TenantPropertiesPage() {
  let properties: Property[] = [];
  let errorMessage = "";

  try {
    const result = await getAllPropertiesAction();
    properties = Array.isArray(result?.data) ? result.data : [];
  } catch (error) {
    console.error("Properties loading failed:", error);
    errorMessage = "Unable to load properties right now.";
  }

  const availableProperties = properties.filter(
    (property) => property.status === "AVAILABLE"
  );

  return (
    <div className="mx-auto max-w-7xl space-y-6">
      <div>
        <h1 className="text-2xl font-bold sm:text-3xl">
          Explore Properties
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Find a property that matches your needs.
        </p>
      </div>

      <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border bg-background p-4">
        <div className="flex items-center gap-3">
          <div className="rounded-lg bg-primary/10 p-2 text-primary">
            <Building2 className="h-5 w-5" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">
              Available Properties
            </p>
            <p className="text-xl font-bold">
              {availableProperties.length}
            </p>
          </div>
        </div>

        <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-600">
          Available for rent
        </span>
      </div>

      {errorMessage ? (
        <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-8 text-center">
          <p className="font-medium text-red-600">{errorMessage}</p>
        </div>
      ) : availableProperties.length === 0 ? (
        <div className="rounded-xl border border-dashed bg-background px-6 py-16 text-center">
          <Search className="mx-auto h-12 w-12 text-muted-foreground/50" />
          <h2 className="mt-4 text-lg font-semibold">
            No Properties Available
          </h2>
          <p className="mt-2 text-sm text-muted-foreground">
            There are no available properties at the moment.
            Please check back later.
          </p>
          <Link
            href="/tenant/dashboard"
            className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2.5 text-sm font-medium text-primary-foreground hover:opacity-90"
          >
            Back to Dashboard
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      ) : (
        <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-3">
          {availableProperties.map((property) => (
            <article
              key={property.id}
              className="overflow-hidden rounded-xl border bg-background shadow-sm transition hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex h-44 items-center justify-center bg-muted">
                <Building2 className="h-14 w-14 text-muted-foreground/40" />
              </div>

              <div className="space-y-4 p-5">
                <div>
                  <div className="mb-2 flex items-center justify-between gap-2">
                    <span className="rounded-full bg-green-500/10 px-2.5 py-1 text-xs font-medium text-green-600">
                      Available
                    </span>
                    <span className="text-xs text-muted-foreground">
                      {property.propertyType || "Property"}
                    </span>
                  </div>

                  <h2 className="text-lg font-semibold">
                    {property.title}
                  </h2>

                  <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                    <MapPin className="h-4 w-4 shrink-0" />
                    {property.city || property.location || "Location unavailable"}
                  </p>
                </div>

                <div className="flex flex-wrap gap-4 text-sm text-muted-foreground">
                  {property.bedrooms != null && (
                    <span className="flex items-center gap-1">
                      <BedDouble className="h-4 w-4" />
                      {property.bedrooms} Beds
                    </span>
                  )}

                  {property.bathrooms != null && (
                    <span className="flex items-center gap-1">
                      <Bath className="h-4 w-4" />
                      {property.bathrooms} Baths
                    </span>
                  )}
                </div>

                <div className="flex items-center justify-between border-t pt-4">
                  <p className="font-bold text-primary">
                    ৳{Number(property.price || 0).toLocaleString("en-BD")}
                    <span className="text-xs font-normal text-muted-foreground">
                      {" "}/ month
                    </span>
                  </p>

                  <Link
                    href={`/tenant/properties/${property.id}`}
                    className="inline-flex items-center gap-2 rounded-lg bg-primary px-3 py-2 text-sm font-medium text-primary-foreground transition hover:opacity-90"
                  >
                    Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
