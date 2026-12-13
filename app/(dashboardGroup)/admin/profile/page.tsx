
import AdminProfile from "../_components/AdminProfile";

export default function AdminProfilePage() {
  return (
    <div className="min-h-screen bg-muted/30 p-4 sm:p-6 lg:p-8">
      <div className="mx-auto max-w-5xl">
        <div className="mb-8">
          <p className="text-sm font-medium text-primary">
            Account
          </p>

          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            Admin Profile
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            View and manage your administrator account information.
          </p>
        </div>

        <AdminProfile />
      </div>
    </div>
  );
}