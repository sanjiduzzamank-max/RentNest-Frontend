
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  BedDouble,
  Bath,
  Building2,
  CalendarDays,
  MapPin,
  Ruler,
  Tag,
  Star,
  MessageSquare,
  User,
} from "lucide-react";


import { getSinglePropertyAction } from "../../_actions/propertyActions";
import { getPropertyReviewsAction } from "../../../tenant/_actions/reviewActions";

import { dummyImages } from "@/utils/images";

type PropertyDetailsPageProps = {
  params: Promise<{
    id: string;
  }>;
};

const LandlordPropertyDetailsPage = async ({ params }: PropertyDetailsPageProps) => {
  const { id } = await params;

  const result = await getSinglePropertyAction(id);
  const reviewsResult = await getPropertyReviewsAction(id).catch(() => ({ success: false, data: [] }));

  if (!result.success || !result.data) {
    notFound();
  }

  const property = result.data;
  const reviews = reviewsResult.success && Array.isArray(reviewsResult.data) ? reviewsResult.data : [];

  const images = Array.isArray(property.images)
    ? property.images.filter(Boolean)
    : [];

  const hasBackendImage = images.length > 0 && images[0];

  const safeIndex = Math.abs(
    property.id
      ?.split("")
      .reduce((acc: number, char: string) => acc + char.charCodeAt(0), 0) || 0
  );

  const propertyImage = hasBackendImage
    ? images[0]
    : dummyImages[safeIndex % dummyImages.length];

  const averageRating = reviews.length > 0
    ? (reviews.reduce((acc: number, rev: any) => acc + (rev.rating || 5), 0) / reviews.length).toFixed(1)
    : null;

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
        <Link
          href="/landlord/properties"
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Properties
        </Link>

        <div className="mb-6">
          <div className="mb-2 flex flex-wrap items-center gap-2">
            <span className="rounded-full bg-primary/10 px-3 py-1 text-xs font-semibold text-primary">
              {property.propertyType}
            </span>
            <span className="rounded-full bg-green-100 px-3 py-1 text-xs font-semibold text-green-700">
              {property.status}
            </span>
          </div>
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            {property.title}
          </h1>
          <div className="mt-2 flex items-center gap-2 text-sm text-muted-foreground">
            <MapPin className="h-4 w-4" />
            <span>{property.city}{property.location ? `, ${property.location}` : ""}</span>
          </div>
        </div>

        <div className="grid gap-6 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div className="overflow-hidden rounded-2xl border bg-background shadow-sm">
              <div className="relative aspect-video w-full bg-muted">
                {propertyImage ? (
                  <Image
                    src={propertyImage}
                    alt={property.title || "Property image"}
                    fill
                    sizes="(max-width: 1024px) 100vw, 800px"
                    className="h-full w-full object-cover"
                  />
                ) : (
                  <div className="flex h-full items-center justify-center">
                    <Building2 className="h-12 w-12 text-muted-foreground/50" />
                  </div>
                )}
              </div>
            </div>

            <div className="rounded-2xl border bg-background p-6 shadow-sm">
              <h2 className="text-lg font-semibold">Description</h2>
              <p className="mt-3 whitespace-pre-line text-sm leading-7 text-muted-foreground">
                {property.description}
              </p>
            </div>

            <div className="rounded-2xl border bg-background p-6 shadow-sm">
              <div className="flex items-center justify-between border-b pb-4">
                <div>
                  <h2 className="text-lg font-semibold">Tenant Reviews & Feedback</h2>
                  <p className="text-xs text-muted-foreground">What previous or current tenants say about this property</p>
                </div>
                <div className="flex items-center gap-1 bg-yellow-50 border border-yellow-200 px-3 py-1 rounded-full text-yellow-700 text-xs font-semibold">
                  <Star className="h-3.5 w-3.5 fill-yellow-400 text-yellow-400" />
                  <span>{averageRating ? averageRating : "No ratings yet"}</span>
                </div>
              </div>

              <div className="mt-6 space-y-4">
                {reviews.length === 0 ? (
                  <p className="py-6 text-center text-sm text-muted-foreground">
                    No reviews have been added for this property yet.
                  </p>
                ) : (
                  reviews.map((review: any) => (
                    <div key={review.id} className="rounded-xl border p-4 space-y-2 bg-muted/20">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-2">
                          <div className="h-8 w-8 rounded-full bg-primary/10 flex items-center justify-center text-primary font-semibold text-xs">
                            <User className="h-4 w-4" />
                          </div>
                          <div>
                            <p className="text-sm font-semibold">{review.tenant?.name || "Verified Tenant"}</p>
                            <p className="text-[10px] text-muted-foreground">
                              {new Date(review.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                        </div>

                        <div className="flex items-center gap-0.5 text-yellow-500">
                          {Array.from({ length: review.rating || 5 }).map((_, i) => (
                            <Star key={i} className="h-3.5 w-3.5 fill-yellow-400" />
                          ))}
                        </div>
                      </div>

                      <p className="text-sm text-muted-foreground pt-1">
                        &ldquo;{review.comment || review.message}&rdquo;
                      </p>
                    </div>
                  ))
                )}
              </div>
            </div>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border bg-background p-6 shadow-sm">
              <p className="text-sm text-muted-foreground">Monthly Rent</p>
              <p className="mt-2 text-3xl font-bold">৳{Number(property.price).toLocaleString()}</p>
              <p className="mt-1 text-xs text-muted-foreground">per month</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LandlordPropertyDetailsPage;