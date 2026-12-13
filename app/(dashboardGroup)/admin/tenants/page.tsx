
import UsersTable from "../_components/UsersTable";
import { getAllUsersAction } from "../_actions/adminActions";

export default async function AdminTenantsPage() {
  const result = await getAllUsersAction();

  const tenants =
    result.data?.filter(
      (user) => user.role === "TENANT"
    ) ?? [];

  return (
    <div className="min-h-screen bg-muted/30 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm font-medium text-primary">
            Administration
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Tenants
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Manage all registered tenants and their account status.
          </p>
        </div>

        {!result.success ? (
          <div className="rounded-xl border border-red-200 bg-red-50 p-4 text-sm text-red-600">
            {result.message || "Failed to load tenants."}
          </div>
        ) : (
          <UsersTable users={tenants} />
        )}
      </div>
    </div>
  );
}