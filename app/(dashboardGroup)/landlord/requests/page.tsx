
import Link from "next/link";
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  FileText,
  XCircle,
} from "lucide-react";

import {
  getLandlordRentalRequestsAction,
  type RentalRequest,
} from "../_actions/rentalRequestActions";

import RentalRequestCard from "../_components/RentalRequestCard";

export default async function LandlordRequestsPage() {
  const result = await getLandlordRentalRequestsAction();

  const requests: RentalRequest[] =
    result.success && Array.isArray(result.data) ? result.data : [];

  const pendingCount = requests.filter(
    (request) => request.status === "PENDING"
  ).length;

  const approvedCount = requests.filter(
    (request) => request.status === "APPROVED"
  ).length;

  const rejectedCount = requests.filter(
    (request) => request.status === "REJECTED"
  ).length;

  return (
    <main className="min-h-screen bg-muted/30">
      <div className="mx-auto w-full max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        
        <div className="mb-6 sm:mb-8">
          <Link
            href="/landlord/dashboard"
            className="mb-3 inline-flex items-center gap-2 text-xs sm:text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="h-4 w-4" />
            Back to Dashboard
          </Link>

          <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <h1 className="text-xl font-bold tracking-tight sm:text-2xl lg:text-3xl">
                Rental Requests
              </h1>
              <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
                Review and manage rental applications from tenants.
              </p>
            </div>
          </div>
        </div>

        {!result.success && (
          <div className="mb-6 rounded-2xl border border-destructive/30 bg-destructive/10 p-4 sm:p-5">
            <h2 className="font-semibold text-sm sm:text-base text-destructive">
              Unable to load rental requests
            </h2>
            <p className="mt-1 text-xs sm:text-sm text-destructive/80">
              {result.message ||
                "Something went wrong while fetching rental requests."}
            </p>
          </div>
        )}

        <div className="mb-6 sm:mb-8 grid grid-cols-1 gap-3 sm:gap-4 sm:grid-cols-3">
          
          <div className="rounded-2xl border bg-background p-4 sm:p-5 shadow-sm transition-all hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                  Pending
                </p>
                <p className="mt-1 sm:mt-2 text-xl sm:text-2xl font-bold">
                  {pendingCount}
                </p>
              </div>
              <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-yellow-100 text-yellow-700">
                <Clock className="h-5 w-5" />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border bg-background p-4 sm:p-5 shadow-sm transition-all hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                  Approved
                </p>
                <p className="mt-1 sm:mt-2 text-xl sm:text-2xl font-bold">
                  {approvedCount}
                </p>
              </div>
              <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-green-100 text-green-700">
                <CheckCircle2 className="h-5 w-5" />
              </div>
            </div>
          </div>

          <div className="rounded-2xl border bg-background p-4 sm:p-5 shadow-sm transition-all hover:shadow-md">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-xs sm:text-sm font-medium text-muted-foreground">
                  Rejected
                </p>
                <p className="mt-1 sm:mt-2 text-xl sm:text-2xl font-bold">
                  {rejectedCount}
                </p>
              </div>
              <div className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-red-100 text-red-700">
                <XCircle className="h-5 w-5" />
              </div>
            </div>
          </div>
        </div>

        {requests.length === 0 ? (
          <div className="rounded-2xl border bg-background px-4 py-12 sm:px-6 sm:py-16 text-center shadow-sm">
            <div className="mx-auto flex h-14 w-14 sm:h-16 sm:w-16 items-center justify-center rounded-full bg-muted">
              <FileText className="h-7 w-7 sm:h-8 sm:w-8 text-muted-foreground" />
            </div>
            <h2 className="mt-4 sm:mt-5 text-lg sm:text-xl font-semibold">
              No rental requests
            </h2>
            <p className="mx-auto mt-2 max-w-sm sm:max-w-md text-xs sm:text-sm text-muted-foreground">
              You don&apos;t have any rental requests yet. Requests from tenants will
              appear here.
            </p>
          </div>
        ) : (
          <div className="space-y-4 sm:space-y-5">
            {requests.map((request) => (
              <RentalRequestCard key={request.id} request={request} />
            ))}
          </div>
        )}
      </div>
    </main>
  );
}