
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  Bath,
  BedDouble,
  Building2,
  CheckCircle2,
  Home,
  MapPin,
  Plus,
  Ruler,
} from "lucide-react";
import { getLandlordDashboardAction } from "../_actions/dashboardActions";
import { dummyImages } from "@/utils/images";

const LandlordDashboard = async () => {
  const result = await getLandlordDashboardAction();

  const dashboardData = result.success && result.data ? result.data : null;

  const stats = dashboardData?.stats ?? {
    totalProperties: 0,
    available: 0,
    rented: 0,
    pendingRequests: 0,
  };

  const recentProperties = dashboardData?.recentProperties ?? [];

  return (
    <main className="min-h-screen bg-muted/30">
      <div className="mx-auto w-full max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <div className="relative mb-8 overflow-hidden rounded-3xl border bg-background p-6 shadow-sm sm:p-8">
          <div className="relative z-10 max-w-2xl">
            <p className="mb-2 text-sm font-medium text-primary">Landlord Dashboard</p>
            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl lg:text-4xl">
              Manage your properties with ease.
            </h1>
            <p className="mt-3 max-w-xl text-sm leading-6 text-muted-foreground sm:text-base">
              Keep track of your properties, rental status and manage everything from one place.
            </p>
            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/landlord/properties/create"
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground shadow-sm transition-all hover:-translate-y-0.5 hover:opacity-90"
              >
                <Plus className="h-4 w-4" />
                Add New Property
              </Link>
              <Link
                href="/landlord/properties"
                className="inline-flex items-center justify-center gap-2 rounded-xl border bg-background px-5 py-3 text-sm font-semibold transition-colors hover:bg-muted"
              >
                <Building2 className="h-4 w-4" />
                View My Properties
              </Link>
            </div>
          </div>
          <div className="pointer-events-none absolute -right-10 -top-10 hidden h-64 w-64 rounded-full bg-primary/5 sm:block" />
          <Building2 className="pointer-events-none absolute bottom-6 right-10 hidden h-28 w-28 text-primary/10 sm:block" />
        </div>

        {!result.success && (
          <div className="mb-6 rounded-2xl border border-destructive/30 bg-destructive/10 p-5">
            <h2 className="font-semibold text-destructive">Unable to load dashboard</h2>
            <p className="mt-1 text-sm text-destructive/80">
              {result.message || "Something went wrong while loading your dashboard."}
            </p>
          </div>
        )}

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <div className="group rounded-2xl border bg-background p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Total Properties</p>
                <p className="mt-2 text-3xl font-bold">{stats.totalProperties}</p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-primary/10 text-primary">
                <Building2 className="h-5 w-5" />
              </div>
            </div>
            <Link
              href="/landlord/properties"
              className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              Manage properties
              <ArrowRight className="h-3.5 w-3.5" />
            </Link>
          </div>

          <div className="group rounded-2xl border bg-background p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Available</p>
                <p className="mt-2 text-3xl font-bold">{stats.available}</p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-green-100 text-green-600">
                <CheckCircle2 className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Currently available for rent</p>
          </div>

          <div className="group rounded-2xl border bg-background p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Rented</p>
                <p className="mt-2 text-3xl font-bold">{stats.rented}</p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-100 text-blue-600">
                <Home className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Currently rented properties</p>
          </div>

          <div className="group rounded-2xl border bg-background p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md">
            <div className="flex items-start justify-between">
              <div>
                <p className="text-sm font-medium text-muted-foreground">Pending Requests</p>
                <p className="mt-2 text-3xl font-bold">{stats.pendingRequests}</p>
              </div>
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-orange-100 text-orange-600">
                <Home className="h-5 w-5" />
              </div>
            </div>
            <p className="mt-4 text-xs text-muted-foreground">Properties awaiting action</p>
          </div>
        </div>

        <section className="mt-8">
          <div className="mb-4">
            <h2 className="text-lg font-semibold">Quick Actions</h2>
            <p className="mt-1 text-sm text-muted-foreground">Quickly access your most important actions.</p>
          </div>
          <div className="grid gap-4 md:grid-cols-2">
            <Link
              href="/landlord/properties/create"
              className="group rounded-2xl border bg-background p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary transition-transform group-hover:scale-105">
                  <Plus className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold">Add New Property</h3>
                  <p className="mt-1 text-sm text-muted-foreground">Create and publish a new rental property.</p>
                </div>
                <ArrowRight className="ml-auto h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
              </div>
            </Link>

            <Link
              href="/landlord/properties"
              className="group rounded-2xl border bg-background p-5 shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
            >
              <div className="flex items-center gap-4">
                <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-blue-100 text-blue-600 transition-transform group-hover:scale-105">
                  <Building2 className="h-5 w-5" />
                </div>
                <div className="min-w-0">
                  <h3 className="font-semibold">Manage My Properties</h3>
                  <p className="mt-1 text-sm text-muted-foreground">View, edit or delete your properties.</p>
                </div>
                <ArrowRight className="ml-auto h-5 w-5 text-muted-foreground transition-transform group-hover:translate-x-1" />
              </div>
            </Link>
          </div>
        </section>

        <section className="mt-8">
          <div className="mb-4 flex items-end justify-between gap-4">
            <div>
              <h2 className="text-lg font-semibold">Recent Properties</h2>
              <p className="mt-1 text-sm text-muted-foreground">Your latest added properties.</p>
            </div>
            {recentProperties.length > 0 && (
              <Link
                href="/landlord/properties"
                className="hidden items-center gap-1 text-sm font-semibold text-primary hover:underline sm:inline-flex"
              >
                View all
                <ArrowRight className="h-4 w-4" />
              </Link>
            )}
          </div>

          {recentProperties.length === 0 ? (
            <div className="rounded-2xl border bg-background px-6 py-14 text-center shadow-sm">
              <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-muted">
                <Building2 className="h-7 w-7 text-muted-foreground" />
              </div>
              <h3 className="mt-5 text-lg font-semibold">No properties yet</h3>
              <p className="mx-auto mt-2 max-w-md text-sm text-muted-foreground">
                You haven&apos;t added any properties yet. Add your first property to start managing your rentals.
              </p>
              <Link
                href="/landlord/properties/create"
                className="mt-6 inline-flex items-center gap-2 rounded-xl bg-primary px-5 py-3 text-sm font-semibold text-primary-foreground hover:opacity-90"
              >
                <Plus className="h-4 w-4" />
                Add Your First Property
              </Link>
            </div>
          ) : (
            <div className="grid gap-4 md:grid-cols-2">
              {recentProperties.map((property: any, index: number) => {
                const images = Array.isArray(property.images)
                  ? property.images.filter(Boolean)
                  : [];

                const hasBackendImage = images.length > 0 && images[0];

                const safeIndex = Math.abs(
                  property.id
                    ?.split("")
                    .reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0) || index
                );

                const image = hasBackendImage
                  ? images[0]
                  : dummyImages[safeIndex % dummyImages.length];

                return (
                  <div
                    key={property.id}
                    className="group overflow-hidden rounded-2xl border bg-background shadow-sm transition-all hover:-translate-y-1 hover:shadow-md"
                  >
                    <div className="flex flex-col sm:flex-row">
                      <div className="relative h-48 w-full shrink-0 overflow-hidden bg-muted sm:h-auto sm:w-44">
                        {image ? (
                          <Image
                            src={image}
                            alt={property.title || "Property image"}
                            fill
                            sizes="(max-width: 640px) 100vw, 176px"
                            className="object-cover transition-transform duration-300 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full min-h-48 items-center justify-center">
                            <Building2 className="h-10 w-10 text-muted-foreground/50" />
                          </div>
                        )}
                        <span className="absolute left-3 top-3 rounded-full bg-background/90 px-2.5 py-1 text-xs font-semibold shadow-sm">
                          {property.status}
                        </span>
                      </div>

                      <div className="flex min-w-0 flex-1 flex-col p-5">
                        <h3 className="truncate text-base font-semibold">{property.title}</h3>
                        <div className="mt-2 flex items-center gap-1.5 text-sm text-muted-foreground">
                          <MapPin className="h-3.5 w-3.5 shrink-0" />
                          <span className="truncate">
                            {property.city || property.location}
                          </span>
                        </div>

                        <div className="mt-4 grid grid-cols-3 gap-2">
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <BedDouble className="h-3.5 w-3.5" />
                            {property.bedrooms ?? "N/A"}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Bath className="h-3.5 w-3.5" />
                            {property.bathrooms ?? "N/A"}
                          </div>
                          <div className="flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Ruler className="h-3.5 w-3.5" />
                            {property.areaSqft ? `${property.areaSqft}` : "N/A"}
                          </div>
                        </div>

                        <div className="mt-auto pt-5">
                          <div className="flex items-center justify-between gap-3">
                            <div>
                              <p className="text-xs text-muted-foreground">Monthly Rent</p>
                              <p className="mt-0.5 text-lg font-bold">
                                ৳{Number(property.price).toLocaleString()}
                              </p>
                            </div>
                            <Link
                              href={`/landlord/properties/${property.id}`}
                              className="inline-flex items-center gap-2 rounded-lg border px-3 py-2 text-xs font-semibold transition-colors hover:bg-muted"
                            >
                              <Building2 className="h-3.5 w-3.5" />
                              View
                            </Link>
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {recentProperties.length > 0 && (
            <Link
              href="/landlord/properties"
              className="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl border bg-background px-4 py-3 text-sm font-semibold sm:hidden"
            >
              View All Properties
              <ArrowRight className="h-4 w-4" />
            </Link>
          )}
        </section>
      </div>
    </main>
  );
};

export default LandlordDashboard;