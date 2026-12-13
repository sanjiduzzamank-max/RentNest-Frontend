
import PropertiesTable from "../_components/PropertiesTable";

export default function AdminPropertiesPage() {
  return (
    <div className="min-h-screen bg-muted/30 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="text-sm font-medium text-primary">
            Property Management
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Properties
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            View and monitor all properties listed on RentEase.
          </p>
        </div>

        <PropertiesTable />
      </div>
    </div>
  );
}