
import Link from "next/link";
import { ArrowLeft } from "lucide-react";

import {
  getAllCategoriesAction,
} from "../../_actions/categoryActions";

import PropertyCreateForm from "../../_components/PropertyCreateForm";

const PropertyCreatePage = async () => {
  const categoryResult =
    await getAllCategoriesAction();

  const categories =
    categoryResult.success
      ? categoryResult.data ?? []
      : [];

  return (
    <main className="min-h-screen bg-muted/30">
      <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">

        <Link
          href="/landlord/properties"
          className="mb-5 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Properties
        </Link>

        <div className="mb-8">
          <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
            Create Property
          </h1>

          <p className="mt-2 text-sm text-muted-foreground">
            Add a new rental property to your listings.
          </p>
        </div>

        {!categoryResult.success && (
          <div className="mb-6 rounded-xl border border-destructive/30 bg-destructive/10 p-4">
            <p className="text-sm text-destructive">
              {categoryResult.message ||
                "Failed to load categories."}
            </p>
          </div>
        )}

        <PropertyCreateForm
          categories={categories}
        />
      </div>
    </main>
  );
};

export default PropertyCreatePage;