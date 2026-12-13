
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getSinglePropertyAction } from "../../../_actions/propertyActions";
import PropertyEditForm from "../../../_components/PropertyEditForm";

type PropertyEditPageProps = {
  params: Promise<{
    id: string;
  }>;
};

export default async function PropertyEditPage({ params }: PropertyEditPageProps) {
  const { id } = await params;
  const result = await getSinglePropertyAction(id);

  if (!result.success || !result.data) {
    return (
      <div className="mx-auto max-w-3xl px-4 py-10">
        <Link
          href={`/landlord/properties/${id}`}
          className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Property
        </Link>

        <div className="rounded-2xl border border-destructive/30 bg-destructive/10 p-6 shadow-sm">
          <h1 className="text-lg font-semibold text-destructive">
            Unable to load property
          </h1>
          <p className="mt-2 text-sm text-muted-foreground">
            {result.message || "Property information could not be loaded."}
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-4xl px-4 py-8 sm:px-6 lg:px-8">
      <div className="mb-8">
        <Link
          href={`/landlord/properties/${id}`}
          className="mb-4 inline-flex items-center gap-2 text-sm font-medium text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="h-4 w-4" />
          Back to Property
        </Link>

        <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
          Edit Property
        </h1>
        <p className="mt-2 text-sm text-muted-foreground">
          Update your property information and save your changes.
        </p>
      </div>

      <PropertyEditForm property={result.data} />
    </div>
  );
}