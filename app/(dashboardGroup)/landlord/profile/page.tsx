
import { getMyProfileAction } from "../_actions/profileActions";
import ProfileForm from "../_components/ProfileForm";

const LandlordProfilePage = async () => {
  const result = await getMyProfileAction();

  if (!result.success || !result.data) {
    return (
      <main className="min-h-screen bg-muted/30 p-4 sm:p-6 lg:p-8">
        <div className="mx-auto max-w-4xl">
          <div className="rounded-2xl border border-destructive/30 bg-destructive/10 p-6">
            <h1 className="text-lg font-semibold text-destructive">
              Unable to load profile
            </h1>
            <p className="mt-2 text-sm text-destructive/80">
              {result.message || "Something went wrong while loading your profile."}
            </p>
          </div>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-muted/30">
      <div className="mx-auto w-full max-w-5xl px-4 py-6 sm:px-6 lg:px-8 lg:py-8">
        <div className="mb-8">
          <p className="text-sm font-medium text-primary">Account Settings</p>
          <h1 className="mt-1 text-2xl font-bold tracking-tight sm:text-3xl">
            My Profile
          </h1>
          <p className="mt-2 text-sm text-muted-foreground sm:text-base">
            Manage your personal information and profile details.
          </p>
        </div>

        <ProfileForm profile={result.data} />
      </div>
    </main>
  );
};

export default LandlordProfilePage;