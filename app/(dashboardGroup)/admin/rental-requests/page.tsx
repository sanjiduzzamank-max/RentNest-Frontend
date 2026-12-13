
import RentalRequestsTable from "../_components/RentalRequestsTable";
import { getAllAdminRentalRequestsAction } from "../_actions/adminActions";

export default async function AdminRentalRequestsPage() {
  const result = await getAllAdminRentalRequestsAction();

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold tracking-tight">
          Rental Requests
        </h1>

        <p className="mt-1 text-sm text-muted-foreground">
          View and monitor all rental requests.
        </p>
      </div>

      {!result.success ? (
        <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
          {result.message || "Failed to load rental requests."}
        </div>
      ) : (
        <RentalRequestsTable rentals={result.data ?? []} />
      )}
    </div>
  );
}