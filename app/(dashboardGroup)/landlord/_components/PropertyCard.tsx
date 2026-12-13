
"use client";

import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import {
  Building2,
  CalendarDays,
  Edit3,
  Eye,
  MapPin,
  Trash2,
  Image as ImageIcon,
  AlertTriangle,
  X,
} from "lucide-react";

import {
  deletePropertyAction,
  type Property,
} from "../_actions/propertyActions";

import { dummyImages } from "@/utils/images";

type PropertyCardProps = {
  property: Property;
  onDeleted?: (propertyId: string) => void;
};

const PropertyCard = ({
  property,
  onDeleted,
}: PropertyCardProps) => {
  const [deleting, setDeleting] = useState(false);
  const [error, setError] = useState("");
  const [showConfirmModal, setShowConfirmModal] = useState(false);

  const handleDelete = async () => {
    setError("");
    setDeleting(true);

    try {
      const result = await deletePropertyAction(property.id);

      if (!result.success) {
        setError(
          result.message || "Failed to delete property."
        );
        setDeleting(false);
        setShowConfirmModal(false);
        return;
      }

      onDeleted?.(property.id);

      if (!onDeleted) {
        window.location.reload();
      }
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong while deleting the property."
      );
      setDeleting(false);
      setShowConfirmModal(false);
    }
  };

  const statusConfig: Record<
    string,
    {
      label: string;
      className: string;
    }
  > = {
    AVAILABLE: {
      label: "Available",
      className:
        "border-green-200 bg-green-100 text-green-700",
    },
    UNAVAILABLE: {
      label: "Unavailable",
      className:
        "border-yellow-200 bg-yellow-100 text-yellow-700",
    },
    RENTED: {
      label: "Rented",
      className:
        "border-blue-200 bg-blue-100 text-blue-700",
    },
    PENDING: {
      label: "Pending",
      className:
        "border-orange-200 bg-orange-100 text-orange-700",
    },
  };

  const currentStatus = statusConfig[property.status] || {
    label: property.status,
    className:
      "border-gray-200 bg-gray-100 text-gray-700",
  };

  const images = Array.isArray(property?.images)
    ? property.images.filter(Boolean)
    : [];

  const hasBackendImage =
    images.length > 0 && Boolean(images[0]);

  const safeIndex = Math.abs(
    property.id
      ?.split("")
      .reduce(
        (acc, char) => acc + char.charCodeAt(0),
        0
      ) || 0
  );

  const propertyImage = hasBackendImage
    ? images[0]
    : dummyImages[
        safeIndex % dummyImages.length
      ];

  return (
    <>
      <article className="overflow-hidden rounded-2xl border bg-background shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg">
        <div className="relative h-72 w-full overflow-hidden bg-muted sm:h-80">
          {propertyImage ? (
            <Image
              src={propertyImage}
              alt={
                property.title || "Property image"
              }
              fill
              sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              className="object-cover transition-transform duration-300 hover:scale-105"
              priority={false}
            />
          ) : (
            <div className="flex h-full w-full flex-col items-center justify-center gap-3">
              <Building2 className="h-16 w-16 text-muted-foreground" />
              <span className="text-sm text-muted-foreground">
                No image available
              </span>
            </div>
          )}

          {images.length > 1 && (
            <div className="absolute bottom-4 left-4 inline-flex items-center gap-1.5 rounded-full bg-black/65 px-3 py-1.5 text-xs font-medium text-white backdrop-blur-sm">
              <ImageIcon className="h-3.5 w-3.5" />
              {images.length} Photos
            </div>
          )}

          <div
            className={`absolute right-4 top-4 rounded-full border px-3 py-1.5 text-xs font-semibold shadow-sm ${currentStatus.className}`}
          >
            {currentStatus.label}
          </div>
        </div>

        <div className="p-5">
          <h3 className="line-clamp-1 text-lg font-semibold">
            {property.title}
          </h3>

          <div className="mt-2 flex items-start gap-2 text-sm text-muted-foreground">
            <MapPin className="mt-0.5 h-4 w-4 shrink-0" />
            <span className="line-clamp-1">
              {property.city}
              {property.location
                ? `, ${property.location}`
                : ""}
            </span>
          </div>

          <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
            <Building2 className="h-4 w-4 shrink-0" />
            <span>{property.propertyType}</span>

            {property.category?.name && (
              <>
                <span>•</span>
                <span className="truncate">
                  {property.category.name}
                </span>
              </>
            )}
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2 border-y py-4">
            <div>
              <p className="text-xs text-muted-foreground">
                Bedrooms
              </p>
              <p className="mt-1 text-sm font-semibold">
                {property.bedrooms ?? "N/A"}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground">
                Bathrooms
              </p>
              <p className="mt-1 text-sm font-semibold">
                {property.bathrooms ?? "N/A"}
              </p>
            </div>

            <div>
              <p className="text-xs text-muted-foreground">
                Area
              </p>
              <p className="mt-1 text-sm font-semibold">
                {property.areaSqft
                  ? `${property.areaSqft} sqft`
                  : "N/A"}
              </p>
            </div>
          </div>

          <div className="mt-4">
            <p className="text-xs text-muted-foreground">
              Monthly Rent
            </p>
            <p className="mt-1 text-xl font-bold">
              ৳{Number(property.price).toLocaleString()}
            </p>
          </div>

          {error && (
            <div className="mt-4 rounded-lg border border-destructive/30 bg-destructive/10 px-3 py-2 text-sm text-destructive">
              {error}
            </div>
          )}

          <div className="mt-5 grid grid-cols-2 gap-2">
            <Link
              href={`/landlord/properties/${property.id}`}
              className="inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              <Eye className="h-4 w-4" />
              View
            </Link>

            <Link
              href={`/landlord/properties/${property.id}/edit`}
              className="inline-flex items-center justify-center gap-2 rounded-lg border px-3 py-2.5 text-sm font-medium transition-colors hover:bg-muted"
            >
              <Edit3 className="h-4 w-4" />
              Edit
            </Link>
          </div>

          <button
            type="button"
            onClick={() => setShowConfirmModal(true)}
            disabled={deleting}
            className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-lg border border-red-200 px-3 py-2.5 text-sm font-medium text-red-600 transition-colors hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            <Trash2 className="h-4 w-4" />
            Delete Property
          </button>

          {property.createdAt && (
            <div className="mt-4 flex items-center gap-2 text-xs text-muted-foreground">
              <CalendarDays className="h-3.5 w-3.5" />
              <span>
                Added{" "}
                {new Date(
                  property.createdAt
                ).toLocaleDateString("en-US", {
                  year: "numeric",
                  month: "short",
                  day: "numeric",
                })}
              </span>
            </div>
          )}
        </div>
      </article>

      
      {showConfirmModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs animate-in fade-in duration-200">
          <div className="w-full max-w-md rounded-2xl border bg-background p-6 shadow-xl">
            <div className="flex items-center justify-between">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-red-100 text-red-600">
                <AlertTriangle className="h-5 w-5" />
              </div>
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                disabled={deleting}
                className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <h3 className="mt-4 text-lg font-semibold">
              Delete Property
            </h3>
            <p className="mt-2 text-sm text-muted-foreground">
              Are you sure you want to delete <span className="font-semibold text-foreground">&quot;{property.title}&quot;</span>? This action cannot be undone.
            </p>

            <div className="mt-6 flex items-center justify-end gap-3">
              <button
                type="button"
                onClick={() => setShowConfirmModal(false)}
                disabled={deleting}
                className="rounded-xl border px-4 py-2 text-sm font-medium transition-colors hover:bg-muted disabled:opacity-50"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={handleDelete}
                disabled={deleting}
                className="inline-flex items-center justify-center rounded-xl bg-red-600 px-4 py-2 text-sm font-semibold text-white transition-colors hover:bg-red-700 disabled:opacity-50"
              >
                {deleting ? "Deleting..." : "Yes, Delete"}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default PropertyCard;