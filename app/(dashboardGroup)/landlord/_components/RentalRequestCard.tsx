
"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import {
  CalendarDays,
  Check,
  Clock,
  Home,
  Loader2,
  Mail,
  MapPin,
  MessageSquare,
  Phone,
  User,
  X,
  AlertTriangle,
} from "lucide-react";

import {
  updateRentalRequestStatusAction,
  type RentalRequest,
} from "../_actions/rentalRequestActions";

type RentalRequestCardProps = {
  request: RentalRequest;
};

type ActionStatus = "APPROVED" | "REJECTED";

const RentalRequestCard = ({
  request,
}: RentalRequestCardProps) => {
  const router = useRouter();

  const [loading, setLoading] = useState<ActionStatus | null>(
    null
  );

  const [error, setError] = useState("");

  const [confirmAction, setConfirmAction] =
    useState<ActionStatus | null>(null);

  const handleStatusUpdate = async (
    status: ActionStatus
  ) => {
    setError("");
    setLoading(status);

    try {
      const result =
        await updateRentalRequestStatusAction(
          request.id,
          status
        );

      if (!result.success) {
        setError(
          result.message ||
            `Failed to ${
              status === "APPROVED"
                ? "approve"
                : "reject"
            } rental request.`
        );

        return;
      }

      setConfirmAction(null);

      router.refresh();
    } catch (error) {
      setError(
        error instanceof Error
          ? error.message
          : "Something went wrong."
      );
    } finally {
      setLoading(null);
    }
  };

  const openConfirmation = (
    status: ActionStatus
  ) => {
    setError("");
    setConfirmAction(status);
  };

  const closeConfirmation = () => {
    if (loading !== null) return;

    setConfirmAction(null);
  };

  const statusConfig: Record<
    string,
    {
      label: string;
      className: string;
    }
  > = {
    PENDING: {
      label: "Pending",
      className:
        "border-yellow-200 bg-yellow-50 text-yellow-700",
    },
    APPROVED: {
      label: "Approved",
      className:
        "border-green-200 bg-green-50 text-green-700",
    },
    REJECTED: {
      label: "Rejected",
      className:
        "border-red-200 bg-red-50 text-red-700",
    },
  };

  const currentStatus =
    statusConfig[request.status] || {
      label: request.status,
      className:
        "border-gray-200 bg-gray-50 text-gray-700",
    };

  const tenant = request.tenant;
  const property = request.property;

  const isApproveAction =
    confirmAction === "APPROVED";

  return (
    <>
      <article className="overflow-hidden rounded-2xl border bg-background shadow-sm transition-shadow hover:shadow-md">
        <div className="flex flex-col gap-4 border-b p-5 sm:flex-row sm:items-start sm:justify-between">
          <div className="flex gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-full bg-primary/10 text-primary">
              <User className="h-6 w-6" />
            </div>

            <div>
              <h2 className="font-semibold">
                {tenant?.name || "Unknown Tenant"}
              </h2>

              <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                <Mail className="h-3.5 w-3.5" />

                <span>
                  {tenant?.email || "No email"}
                </span>
              </div>

              {tenant?.phone && (
                <div className="mt-1 flex items-center gap-2 text-sm text-muted-foreground">
                  <Phone className="h-3.5 w-3.5" />

                  <span>{tenant.phone}</span>
                </div>
              )}
            </div>
          </div>

          <span
            className={`inline-flex w-fit items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold ${currentStatus.className}`}
          >
            {request.status === "PENDING" && (
              <Clock className="h-3.5 w-3.5" />
            )}

            {request.status === "APPROVED" && (
              <Check className="h-3.5 w-3.5" />
            )}

            {request.status === "REJECTED" && (
              <X className="h-3.5 w-3.5" />
            )}

            {currentStatus.label}
          </span>
        </div>

        <div className="p-5">
          <div className="rounded-xl border bg-muted/30 p-4">
            <div className="flex gap-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-background">
                <Home className="h-5 w-5 text-primary" />
              </div>

              <div className="min-w-0">
                <p className="text-xs font-medium text-muted-foreground">
                  Property
                </p>

                <h3 className="mt-1 truncate font-semibold">
                  {property?.title || "Property"}
                </h3>

                <div className="mt-1 flex items-center gap-1.5 text-sm text-muted-foreground">
                  <MapPin className="h-3.5 w-3.5 shrink-0" />

                  <span>
                    {property?.city}

                    {property?.location
                      ? `, ${property.location}`
                      : ""}
                  </span>
                </div>
              </div>
            </div>
          </div>

          <div className="mt-5 grid gap-4 sm:grid-cols-2">
            <div className="flex items-start gap-3">
              <CalendarDays className="mt-0.5 h-4 w-4 text-muted-foreground" />

              <div>
                <p className="text-xs text-muted-foreground">
                  Requested Move-in
                </p>

                <p className="mt-1 text-sm font-medium">
                  {new Date(
                    request.moveInDate
                  ).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>

            <div className="flex items-start gap-3">
              <Clock className="mt-0.5 h-4 w-4 text-muted-foreground" />

              <div>
                <p className="text-xs text-muted-foreground">
                  Requested On
                </p>

                <p className="mt-1 text-sm font-medium">
                  {new Date(
                    request.createdAt
                  ).toLocaleDateString("en-US", {
                    year: "numeric",
                    month: "short",
                    day: "numeric",
                  })}
                </p>
              </div>
            </div>
          </div>

          {request.message && (
            <div className="mt-5 rounded-xl border p-4">
              <div className="flex items-center gap-2">
                <MessageSquare className="h-4 w-4 text-muted-foreground" />

                <p className="text-sm font-medium">
                  Tenant Message
                </p>
              </div>

              <p className="mt-2 text-sm leading-6 text-muted-foreground">
                {request.message}
              </p>
            </div>
          )}

          {error && (
            <div className="mt-4 rounded-lg border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-600">
              {error}
            </div>
          )}

          {request.status === "PENDING" && (
            <div className="mt-5 grid gap-2 sm:grid-cols-2">
              <button
                type="button"
                disabled={loading !== null}
                onClick={() =>
                  openConfirmation("APPROVED")
                }
                className="inline-flex items-center justify-center gap-2 rounded-lg bg-green-600 px-4 py-2.5 text-sm font-semibold text-white transition-all hover:bg-green-700 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading === "APPROVED" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <Check className="h-4 w-4" />
                )}

                Approve Request
              </button>

              <button
                type="button"
                disabled={loading !== null}
                onClick={() =>
                  openConfirmation("REJECTED")
                }
                className="inline-flex items-center justify-center gap-2 rounded-lg border border-red-200 px-4 py-2.5 text-sm font-semibold text-red-600 transition-all hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {loading === "REJECTED" ? (
                  <Loader2 className="h-4 w-4 animate-spin" />
                ) : (
                  <X className="h-4 w-4" />
                )}

                Reject Request
              </button>
            </div>
          )}
        </div>
      </article>

      {confirmAction && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 p-4 backdrop-blur-sm">
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="confirmation-title"
            className="w-full max-w-md overflow-hidden rounded-2xl border bg-background shadow-2xl"
          >
            <div className="border-b px-6 py-5">
              <div className="flex items-start gap-4">
                <div
                  className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-full ${
                    isApproveAction
                      ? "bg-green-100 text-green-600"
                      : "bg-red-100 text-red-600"
                  }`}
                >
                  {isApproveAction ? (
                    <Check className="h-5 w-5" />
                  ) : (
                    <AlertTriangle className="h-5 w-5" />
                  )}
                </div>

                <div>
                  <h2
                    id="confirmation-title"
                    className="text-lg font-bold"
                  >
                    {isApproveAction
                      ? "Approve Rental Request?"
                      : "Reject Rental Request?"}
                  </h2>

                  <p className="mt-1 text-sm text-muted-foreground">
                    Please confirm this action before
                    continuing.
                  </p>
                </div>
              </div>
            </div>

            <div className="px-6 py-5">
              <div className="rounded-xl border bg-muted/40 p-4">
                <p className="text-xs font-medium text-muted-foreground">
                  Tenant
                </p>

                <p className="mt-1 font-semibold">
                  {tenant?.name ||
                    "Unknown Tenant"}
                </p>

                <p className="mt-2 text-xs font-medium text-muted-foreground">
                  Property
                </p>

                <p className="mt-1 font-semibold">
                  {property?.title || "Property"}
                </p>
              </div>

              <div
                className={`mt-4 rounded-xl border p-4 text-sm leading-6 ${
                  isApproveAction
                    ? "border-green-200 bg-green-50 text-green-800"
                    : "border-red-200 bg-red-50 text-red-800"
                }`}
              >
                {isApproveAction ? (
                  <>
                    <strong>
                      Approving this request
                    </strong>{" "}
                    will mark this property as{" "}
                    <strong>Rented</strong>. Other
                    pending requests for this property
                    will automatically be rejected.
                  </>
                ) : (
                  <>
                    Are you sure you want to{" "}
                    <strong>reject</strong> this rental
                    request? This action cannot be undone
                    from this screen.
                  </>
                )}
              </div>
            </div>

            <div className="flex flex-col-reverse gap-2 border-t bg-muted/20 px-6 py-4 sm:flex-row sm:justify-end">
              <button
                type="button"
                disabled={loading !== null}
                onClick={closeConfirmation}
                className="inline-flex items-center justify-center rounded-lg border px-4 py-2.5 text-sm font-medium transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
              >
                Cancel
              </button>

              <button
                type="button"
                disabled={loading !== null}
                onClick={() =>
                  handleStatusUpdate(
                    confirmAction
                  )
                }
                className={`inline-flex items-center justify-center gap-2 rounded-lg px-4 py-2.5 text-sm font-semibold text-white transition-all disabled:cursor-not-allowed disabled:opacity-50 ${
                  isApproveAction
                    ? "bg-green-600 hover:bg-green-700"
                    : "bg-red-600 hover:bg-red-700"
                }`}
              >
                {loading === confirmAction ? (
                  <>
                    <Loader2 className="h-4 w-4 animate-spin" />

                    {isApproveAction
                      ? "Approving..."
                      : "Rejecting..."}
                  </>
                ) : (
                  <>
                    {isApproveAction ? (
                      <Check className="h-4 w-4" />
                    ) : (
                      <X className="h-4 w-4" />
                    )}

                    {isApproveAction
                      ? "Yes, Approve"
                      : "Yes, Reject"}
                  </>
                )}
              </button>
            </div>
          </div>
        </div>
      )}
    </>
  );
};

export default RentalRequestCard;