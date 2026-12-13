import Link from "next/link";
import {
  Building2,
  Search,
  Home,
  ArrowRight,
  MapPin,
} from "lucide-react";
import { getAllPropertiesAction } from "../../landlord/_actions/propertyActions";
import type { Property } from "../../landlord/_actions/propertyActions";

export const dynamic = "force-dynamic";

export default async function TenantDashboard() {
  let properties: Property[] = [];

  try {
    const result = await getAllPropertiesAction();
    properties = Array.isArray(result?.data) ? result.data : [];
  } catch (error) {
    console.error("Tenant dashboard property loading failed:", error);
  }

  const availableProperties = properties.filter(
    (property) => property.status === "AVAILABLE"
  );

  const featuredProperties = availableProperties.slice(0, 3);

  return (
    <div className="mx-auto max-w-7xl space-y-8">
      <section className="rounded-2xl bg-primary p-6 text-primary-foreground shadow-sm sm:p-8">
        <div className="max-w-2xl">
          <p className="mb-2 text-sm font-medium opacity-80">
            Welcome to RentNest
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            Find Your Perfect Home
          </h1>

          <p className="mt-3 text-sm leading-6 opacity-85 sm:text-base">
            Explore available properties and discover a place
            that feels like home.
          </p>

          <Link
            href="/tenant/properties"
            className="mt-6 inline-flex items-center gap-2 rounded-lg bg-background px-5 py-3 text-sm font-semibold text-foreground transition hover:opacity-90"
          >
            <Search className="h-4 w-4" />
            Explore Properties
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      <section className="grid gap-4 sm:grid-cols-2">
        <div className="flex items-center gap-4 rounded-xl border bg-background p-5 shadow-sm">
          <div className="rounded-xl bg-primary/10 p-3 text-primary">
            <Building2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">
              Total Properties
            </p>
            <h2 className="text-2xl font-bold">
              {properties.length}
            </h2>
          </div>
        </div>

        <div className="flex items-center gap-4 rounded-xl border bg-background p-5 shadow-sm">
          <div className="rounded-xl bg-green-500/10 p-3 text-green-600">
            <Home className="h-6 w-6" />
          </div>
          <div>
            <p className="text-sm text-muted-foreground">
              Available Properties
            </p>
            <h2 className="text-2xl font-bold">
              {availableProperties.length}
            </h2>
          </div>
        </div>
      </section>

      <section>
        <div className="mb-5 flex flex-wrap items-center justify-between gap-3">
          <div>
            <h2 className="text-xl font-bold">Featured Properties</h2>
            <p className="mt-1 text-sm text-muted-foreground">
              Explore some of the available properties.
            </p>
          </div>

          <Link
            href="/tenant/properties"
            className="inline-flex items-center gap-2 text-sm font-semibold text-primary hover:underline"
          >
            View All
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>

        {featuredProperties.length > 0 ? (
          <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
            {featuredProperties.map((property) => (
              <article
                key={property.id}
                className="overflow-hidden rounded-xl border bg-background shadow-sm transition hover:shadow-md"
              >
                <div className="flex h-36 items-center justify-center bg-muted">
                  <Building2 className="h-12 w-12 text-muted-foreground/50" />
                </div>

                <div className="space-y-3 p-5">
                  <div>
                    <h3 className="font-semibold">
                      {property.title}
                    </h3>
                    <p className="mt-1 flex items-center gap-1 text-sm text-muted-foreground">
                      <MapPin className="h-4 w-4" />
                      {property.city || property.location || "Location unavailable"}
                    </p>
                  </div>

                  <div className="flex items-center justify-between border-t pt-3">
                    <p className="font-bold text-primary">
                      ৳{Number(property.price || 0).toLocaleString("en-BD")}
                      <span className="text-xs font-normal text-muted-foreground">
                        {" "}/ month
                      </span>
                    </p>

                    <span className="rounded-full bg-green-500/10 px-3 py-1 text-xs font-medium text-green-600">
                      Available
                    </span>
                  </div>

                  <Link
                    href={`/tenant/properties/${property.id}`}
                    className="flex w-full items-center justify-center gap-2 rounded-lg border px-4 py-2.5 text-sm font-medium transition hover:bg-muted"
                  >
                    View Details
                    <ArrowRight className="h-4 w-4" />
                  </Link>
                </div>
              </article>
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed bg-background px-6 py-12 text-center">
            <Building2 className="mx-auto h-10 w-10 text-muted-foreground/50" />
            <h3 className="mt-4 font-semibold">
              No Available Properties
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              There are no available properties right now.
              Please check again later.
            </p>
          </div>
        )}
      </section>
    </div>
  );
}
