
"use client";

import { useEffect, useState } from "react";
import {
  Building2,
  ChevronLeft,
  ChevronRight,
  Loader2,
  MapPin,
  Search,
  User,
} from "lucide-react";

import {
  getAllAdminPropertiesAction,
  type AdminProperty,
} from "../_actions/adminActions";

export default function PropertiesTable() {
  const [properties, setProperties] = useState<AdminProperty[]>([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [status, setStatus] = useState("");
  const [propertyType, setPropertyType] = useState("");
  const [page, setPage] = useState(1);
  const [meta, setMeta] = useState({
    page: 1,
    limit: 10,
    total: 0,
    totalPages: 1,
  });
  const [error, setError] = useState("");

  const limit = 10;

  const loadProperties = async () => {
    try {
      setLoading(true);
      setError("");

      const query: Record<string, string> = {
        page: String(page),
        limit: String(limit),
        sortBy: "createdAt",
        sortOrder: "desc",
      };

      if (search.trim()) {
        query.searchTerm = search.trim();
      }

      if (status) {
        query.status = status;
      }

      if (propertyType) {
        query.propertyType = propertyType;
      }

      const result = await getAllAdminPropertiesAction(query);

      if (!result.success) {
        setError(result.message || "Failed to fetch properties.");
        setProperties([]);
        return;
      }

      setProperties(result.data ?? []);

      if (result.meta) {
        setMeta(result.meta);
      }
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Something went wrong."
      );
      setProperties([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadProperties();
  }, [page, status, propertyType]);

  const handleSearch = () => {
    setPage(1);
    loadProperties();
  };

  const handleReset = () => {
    setSearch("");
    setStatus("");
    setPropertyType("");
    setPage(1);
  };

  const getStatusBadge = (value?: string) => {
    switch (value) {
      case "AVAILABLE":
        return "border-green-200 bg-green-50 text-green-700";
      case "RENTED":
        return "border-blue-200 bg-blue-50 text-blue-700";
      case "UNAVAILABLE":
        return "border-red-200 bg-red-50 text-red-700";
      default:
        return "border-gray-200 bg-gray-50 text-gray-700";
    }
  };

  const getPropertyTypeLabel = (value?: string) => {
    if (!value) return "—";

    return value
      .toLowerCase()
      .replace(/_/g, " ")
      .replace(/\b\w/g, (letter) => letter.toUpperCase());
  };

  return (
    <div className="overflow-hidden rounded-2xl border bg-background shadow-sm">
      
      <div className="border-b p-4">
        <div className="flex flex-col gap-4 xl:flex-row xl:items-center xl:justify-between">
          <div>
            <h2 className="font-semibold">All Properties</h2>
            <p className="mt-1 text-xs text-muted-foreground">
              {meta.total} properties found
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground" />
              <input
                type="text"
                value={search}
                onChange={(e) => setSearch(e.target.value)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    handleSearch();
                  }
                }}
                placeholder="Search city or location..."
                className="h-10 w-full rounded-lg border bg-background pl-9 pr-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/10 sm:w-64"
              />
            </div>

            <select
              value={status}
              onChange={(e) => {
                setStatus(e.target.value);
                setPage(1);
              }}
              className="h-10 rounded-lg border bg-background px-3 text-sm outline-none focus:border-primary"
            >
              <option value="">All Status</option>
              <option value="AVAILABLE">Available</option>
              <option value="RENTED">Rented</option>
              <option value="UNAVAILABLE">Unavailable</option>
            </select>

            <select
              value={propertyType}
              onChange={(e) => {
                setPropertyType(e.target.value);
                setPage(1);
              }}
              className="h-10 rounded-lg border bg-background px-3 text-sm outline-none focus:border-primary"
            >
              <option value="">All Types</option>
              <option value="APARTMENT">Apartment</option>
              <option value="HOUSE">House</option>
              <option value="ROOM">Room</option>
              <option value="STUDIO">Studio</option>
            </select>

            {(search || status || propertyType) && (
              <button
                type="button"
                onClick={handleReset}
                className="h-10 rounded-lg border px-4 text-sm font-medium transition hover:bg-muted"
              >
                Reset
              </button>
            )}

            <button
              type="button"
              onClick={handleSearch}
              className="inline-flex h-10 items-center justify-center gap-2 rounded-lg bg-primary px-4 text-sm font-semibold text-primary-foreground transition hover:opacity-90"
            >
              <Search className="h-4 w-4" />
              Search
            </button>
          </div>
        </div>
      </div>

      {error && (
        <div className="border-b border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </div>
      )}

      {loading ? (
        <div className="flex min-h-87.5 items-center justify-center">
          <div className="flex items-center gap-2 text-sm text-muted-foreground">
            <Loader2 className="h-5 w-5 animate-spin" />
            Loading properties...
          </div>
        </div>
      ) : properties.length === 0 ? (
        <div className="flex min-h-87.5 flex-col items-center justify-center px-4 text-center">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-muted">
            <Building2 className="h-6 w-6 text-muted-foreground" />
          </div>
          <h3 className="mt-4 font-semibold">No properties found</h3>
          <p className="mt-1 text-sm text-muted-foreground">
            Try changing your search or filters.
          </p>
        </div>
      ) : (
        <>
          <div className="overflow-x-auto">
            <table className="w-full min-w-250 text-sm">
              <thead>
                <tr className="border-b bg-muted/30 text-left">
                  <th className="px-5 py-4 font-semibold">Property</th>
                  <th className="px-5 py-4 font-semibold">Location</th>
                  <th className="px-5 py-4 font-semibold">Landlord</th>
                  <th className="px-5 py-4 font-semibold">Type</th>
                  <th className="px-5 py-4 font-semibold">Price</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                </tr>
              </thead>
              <tbody className="divide-y">
                {properties.map((property) => (
                  <tr
                    key={property.id}
                    className="transition-colors hover:bg-muted/20"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
                          <Building2 className="h-5 w-5" />
                        </div>
                        <div className="min-w-0">
                          <p className="max-w-60 truncate font-semibold">
                            {property.title}
                          </p>
                          {property.category?.name && (
                            <p className="mt-1 text-xs text-muted-foreground">
                              {property.category.name}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-start gap-2">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-muted-foreground" />
                        <div>
                          <p className="font-medium">{property.city}</p>
                          {property.location && (
                            <p className="max-w-45 truncate text-xs text-muted-foreground">
                              {property.location}
                            </p>
                          )}
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center gap-2">
                        <div className="flex h-8 w-8 items-center justify-center rounded-full bg-muted">
                          <User className="h-4 w-4 text-muted-foreground" />
                        </div>
                        <div className="min-w-0">
                          <p className="max-w-37.5 truncate font-medium">
                            {property.landlord?.name || "Unknown"}
                          </p>
                          <p className="max-w-45 truncate text-xs text-muted-foreground">
                            {property.landlord?.email || "No email"}
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <span className="rounded-full border bg-muted/50 px-2.5 py-1 text-xs font-medium">
                        {getPropertyTypeLabel(property.propertyType)}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <p className="font-semibold">
                        ৳{Number(property.price).toLocaleString()}
                      </p>
                      <p className="text-xs text-muted-foreground">/ month</p>
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full border px-2.5 py-1 text-xs font-semibold ${getStatusBadge(
                          property.status
                        )}`}
                      >
                        {property.status || "Unknown"}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="flex flex-col gap-3 border-t px-5 py-4 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-xs text-muted-foreground">
              Showing{" "}
              {meta.total === 0 ? 0 : (page - 1) * limit + 1} to{" "}
              {Math.min(page * limit, meta.total)} of {meta.total} properties
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={page <= 1 || loading}
                onClick={() =>
                  setPage((current) => Math.max(1, current - 1))
                }
                className="inline-flex h-9 items-center gap-1 rounded-lg border px-3 text-sm font-medium transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
              >
                <ChevronLeft className="h-4 w-4" />
                Previous
              </button>

              <div className="flex h-9 min-w-9 items-center justify-center rounded-lg bg-primary px-3 text-sm font-semibold text-primary-foreground">
                {page}
              </div>

              <button
                type="button"
                disabled={page >= meta.totalPages || loading}
                onClick={() =>
                  setPage((current) =>
                    Math.min(meta.totalPages, current + 1)
                  )
                }
                className="inline-flex h-9 items-center gap-1 rounded-lg border px-3 text-sm font-medium transition hover:bg-muted disabled:cursor-not-allowed disabled:opacity-40"
              >
                Next
                <ChevronRight className="h-4 w-4" />
              </button>
            </div>
          </div>
        </>
      )}
    </div>
  );
}