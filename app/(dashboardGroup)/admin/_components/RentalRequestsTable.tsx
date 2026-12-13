
"use client";

import {
  CalendarDays,
  CheckCircle2,
  Clock3,
  Home,
  Mail,
  MapPin,
  User,
  XCircle,
} from "lucide-react";

import type { AdminRentalRequest } from "../_actions/adminActions";

type RentalRequestsTableProps = {
  rentals: AdminRentalRequest[];
};

const RentalRequestsTable = ({
  rentals,
}: RentalRequestsTableProps) => {
  const getStatusConfig = (status: string) => {
    switch (status) {
      case "APPROVED":
        return {
          label: "Approved",
          className:
            "bg-green-50 text-green-700 border-green-200",
          icon: CheckCircle2,
        };

      case "REJECTED":
        return {
          label: "Rejected",
          className:
            "bg-red-50 text-red-700 border-red-200",
          icon: XCircle,
        };

      default:
        return {
          label: "Pending",
          className:
            "bg-yellow-50 text-yellow-700 border-yellow-200",
          icon: Clock3,
        };
    }
  };

  if (!rentals.length) {
    return (
      <div className="rounded-2xl border bg-background p-10 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-muted">
          <Home className="h-6 w-6 text-muted-foreground" />
        </div>

        <h3 className="mt-4 text-lg font-semibold">
          No rental requests
        </h3>

        <p className="mt-1 text-sm text-muted-foreground">
          There are no rental requests available yet.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border bg-background shadow-sm">
      <div className="border-b px-5 py-4">
        <div className="flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold">
              Rental Requests
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Monitor all rental requests from tenants.
            </p>
          </div>

          <div className="rounded-full bg-primary/10 px-3 py-1 text-sm font-semibold text-primary">
            {rentals.length} Requests
          </div>
        </div>
      </div>

      <div className="hidden overflow-x-auto md:block">
        <table className="w-full">
          <thead>
            <tr className="border-b bg-muted/30 text-left">
              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Tenant
              </th>

              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Property
              </th>

              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Move-in
              </th>

              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Requested
              </th>

              <th className="px-5 py-3 text-xs font-semibold uppercase tracking-wide text-muted-foreground">
                Status
              </th>
            </tr>
          </thead>

          <tbody className="divide-y">
            {rentals.map((rental) => {
              const status = getStatusConfig(rental.status);
              const StatusIcon = status.icon;

              return (
                <tr
                  key={rental.id}
                  className="transition-colors hover:bg-muted/20"
                >
                  <td className="px-5 py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                        <User className="h-4 w-4" />
                      </div>

                      <div className="min-w-0">
                        <p className="truncate font-medium">
                          {rental.tenant?.name ||
                            "Unknown Tenant"}
                        </p>

                        <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                          <Mail className="h-3 w-3" />

                          <span className="truncate">
                            {rental.tenant?.email ||
                              "No email"}
                          </span>
                        </div>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="max-w-60">
                      <p className="truncate font-medium">
                        {rental.property?.title ||
                          "Unknown Property"}
                      </p>

                      <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                        <MapPin className="h-3 w-3 shrink-0" />

                        <span className="truncate">
                          {rental.property?.city ||
                            "Unknown location"}

                          {rental.property?.location
                            ? `, ${rental.property.location}`
                            : ""}
                        </span>
                      </div>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm">
                      <CalendarDays className="h-4 w-4 text-muted-foreground" />

                      <span>
                        {new Date(
                          rental.moveInDate
                        ).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                      <Clock3 className="h-4 w-4" />

                      <span>
                        {new Date(
                          rental.createdAt
                        ).toLocaleDateString("en-US", {
                          year: "numeric",
                          month: "short",
                          day: "numeric",
                        })}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4">
                    <span
                      className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${status.className}`}
                    >
                      <StatusIcon className="h-3.5 w-3.5" />

                      {status.label}
                    </span>
                  </td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>

      <div className="divide-y md:hidden">
        {rentals.map((rental) => {
          const status = getStatusConfig(rental.status);
          const StatusIcon = status.icon;

          return (
            <div key={rental.id} className="p-5">
              <div className="flex items-start justify-between gap-3">
                <div className="flex min-w-0 gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
                    <User className="h-4 w-4" />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate font-semibold">
                      {rental.tenant?.name ||
                        "Unknown Tenant"}
                    </h3>

                    <p className="mt-1 truncate text-xs text-muted-foreground">
                      {rental.tenant?.email || "No email"}
                    </p>
                  </div>
                </div>

                <span
                  className={`inline-flex shrink-0 items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-semibold ${status.className}`}
                >
                  <StatusIcon className="h-3 w-3" />
                  {status.label}
                </span>
              </div>

              <div className="mt-4 rounded-xl border bg-muted/20 p-4">
                <div className="flex gap-3">
                  <Home className="mt-0.5 h-4 w-4 shrink-0 text-primary" />

                  <div className="min-w-0">
                    <p className="text-xs text-muted-foreground">
                      Property
                    </p>

                    <p className="mt-1 truncate text-sm font-semibold">
                      {rental.property?.title ||
                        "Unknown Property"}
                    </p>

                    <div className="mt-1 flex items-center gap-1 text-xs text-muted-foreground">
                      <MapPin className="h-3 w-3" />

                      <span className="truncate">
                        {rental.property?.city ||
                          "Unknown location"}
                      </span>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-4 grid grid-cols-2 gap-3">
                <div>
                  <p className="text-xs text-muted-foreground">
                    Move-in Date
                  </p>

                  <p className="mt-1 text-sm font-medium">
                    {new Date(
                      rental.moveInDate
                    ).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>

                <div>
                  <p className="text-xs text-muted-foreground">
                    Requested
                  </p>

                  <p className="mt-1 text-sm font-medium">
                    {new Date(
                      rental.createdAt
                    ).toLocaleDateString("en-US", {
                      month: "short",
                      day: "numeric",
                      year: "numeric",
                    })}
                  </p>
                </div>
              </div>

              {rental.message && (
                <div className="mt-4 rounded-lg bg-muted/30 p-3">
                  <p className="line-clamp-2 text-sm text-muted-foreground">
                    {rental.message}
                  </p>
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default RentalRequestsTable;