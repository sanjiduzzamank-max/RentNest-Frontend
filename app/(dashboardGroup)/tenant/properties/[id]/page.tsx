import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  MapPin,
  BedDouble,
  Bath,
  Ruler,
  Building2,
  CheckCircle2,
} from "lucide-react";

import {
  getSinglePropertyAction,
} from "../../../landlord/_actions/propertyActions";

type Props = {
  params: Promise<{ id: string }>;
};

export const dynamic = "force-dynamic";

export default async function TenantPropertyDetailsPage({ params }: Props) {
  const { id } = await params;

  let result;

  try {
    result = await getSinglePropertyAction(id);
  } catch (error) {
    console.error("Property details loading failed:", error);
    notFound();
  }

  if (!result?.success || !result.data) {
    notFound();
  }

  const property = result.data;

  const amenities = Array.isArray(property.amenities)
    ? property.amenities
    : [];

  return (
    <div className="mx-auto max-w-5xl space-y-6">
      <Link
        href="/tenant/properties"
        className="inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-primary"
      >
        <ArrowLeft className="h-4 w-4" />
        Back to Properties
      </Link>

      <div className="flex h-64 items-center justify-center rounded-2xl bg-muted sm:h-80">
        <Building2 className="h-20 w-20 text-muted-foreground/40" />
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_320px]">
        <section className="space-y-6">
          <div className="rounded-xl border bg-background p-5 sm:p-6">
            <div className="mb-3 flex flex-wrap items-center gap-2">
              <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-semibold text-green-600">
                {property.status === "AVAILABLE"
                  ? "Available"
                  : property.status}
              </span>

              <span className="rounded-full bg-muted px-3 py-1 text-xs">
                {property.propertyType || "Property"}
              </span>
            </div>

            <h1 className="text-2xl font-bold sm:text-3xl">
              {property.title}
            </h1>

            <p className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <MapPin className="h-4 w-4 shrink-0" />
              {property.address || property.location || property.city || "Location unavailable"}
            </p>

            <div className="mt-6 grid grid-cols-2 gap-4 border-t pt-5 sm:grid-cols-3">
              <div className="flex items-center gap-2 text-sm">
                <BedDouble className="h-5 w-5 text-primary" />
                <span>{property.bedrooms ?? "N/A"} Bedrooms</span>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <Bath className="h-5 w-5 text-primary" />
                <span>{property.bathrooms ?? "N/A"} Bathrooms</span>
              </div>

              <div className="flex items-center gap-2 text-sm">
                <Ruler className="h-5 w-5 text-primary" />
                <span>{property.areaSqft ?? "N/A"} Sq Ft</span>
              </div>
            </div>
          </div>

          <div className="rounded-xl border bg-background p-5 sm:p-6">
            <h2 className="text-lg font-bold">Description</h2>
            <p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted-foreground">
              {property.description || "No description available for this property."}
            </p>
          </div>

          <div className="rounded-xl border bg-background p-5 sm:p-6">
            <h2 className="text-lg font-bold">Property Amenities</h2>

            {amenities.length > 0 ? (
              <div className="mt-4 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {amenities.map((amenity, index) => (
                  <div
                    key={index}
                    className="flex items-center gap-2 text-sm text-muted-foreground"
                  >
                    <CheckCircle2 className="h-4 w-4 text-green-600" />
                    {typeof amenity === "string"
                      ? amenity
                      : String(amenity)}
                  </div>
                ))}
              </div>
            ) : (
              <p className="mt-3 text-sm text-muted-foreground">
                No amenities information available.
              </p>
            )}
          </div>
        </section>

        <aside>
          <div className="sticky top-6 rounded-xl border bg-background p-5 shadow-sm">
            <p className="text-sm text-muted-foreground">
              Monthly Rent
            </p>

            <p className="mt-1 text-3xl font-bold text-primary">
              ৳{Number(property.price || 0).toLocaleString("en-BD")}
            </p>

            <p className="text-xs text-muted-foreground">Per month</p>

            <div className="my-5 border-t" />

            <p className="text-sm font-semibold">Location</p>
            <p className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
              <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
              {property.address || property.location || property.city || "Not specified"}
            </p>

            <div className="mt-5 rounded-lg bg-muted/60 p-3 text-xs leading-5 text-muted-foreground">
              Property details are provided for viewing.
              Rental request submission will be added when the
              tenant request API is available.
            </div>

            <Link
              href="/tenant/properties"
              className="mt-5 flex w-full items-center justify-center rounded-lg border px-4 py-2.5 text-sm font-medium hover:bg-muted"
            >
              Browse More Properties
            </Link>
          </div>
        </aside>
      </div>
    </div>
  );
}
