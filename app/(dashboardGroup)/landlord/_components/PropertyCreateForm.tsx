
"use client";

import { useActionState } from "react";
import { useRouter } from "next/navigation";
import {
  AlertCircle,
  Building2,
  CheckCircle2,
  Loader2,
  MapPin,
} from "lucide-react";

import {
  createPropertyAction,
  type PropertyActionState,
  type PropertyType,
} from "../_actions/propertyActions";

import type { Category } from "../_actions/categoryActions";


type PropertyCreateFormProps = {
  categories: Category[];
};

type CreatePropertyFormState = PropertyActionState & {
  success: boolean;
};


const initialState: CreatePropertyFormState = {
  success: false,
  message: "",
};



const propertyTypes: {
  value: PropertyType;
  label: string;
}[] = [
  {
    value: "APARTMENT",
    label: "Apartment",
  },
  {
    value: "HOUSE",
    label: "House",
  },
  {
    value: "VILLA",
    label: "Villa",
  },
  {
    value: "OFFICE",
    label: "Office",
  },
  {
    value: "STUDIO",
    label: "Studio",
  },
];



const PropertyCreateForm = ({
  categories,
}: PropertyCreateFormProps) => {
  const router = useRouter();

  const [state, formAction, isPending] =
    useActionState(
      async (
        _previousState: CreatePropertyFormState,
        formData: FormData
      ): Promise<CreatePropertyFormState> => {
        
        const title =
          String(formData.get("title") || "").trim();

        const description =
          String(
            formData.get("description") || ""
          ).trim();

        const address =
          String(
            formData.get("address") || ""
          ).trim();

        const city =
          String(
            formData.get("city") || ""
          ).trim();

        const location =
          String(
            formData.get("location") || ""
          ).trim();

        const priceValue =
          String(
            formData.get("price") || ""
          ).trim();

        const bedroomsValue =
          String(
            formData.get("bedrooms") || ""
          ).trim();

        const bathroomsValue =
          String(
            formData.get("bathrooms") || ""
          ).trim();

        const areaSqftValue =
          String(
            formData.get("areaSqft") || ""
          ).trim();

        const propertyType =
          String(
            formData.get("propertyType") || ""
          ) as PropertyType;

        const categoryId =
          String(
            formData.get("categoryId") || ""
          ).trim();


        if (!title) {
          return {
            success: false,
            message: "Property title is required.",
          };
        }

        if (!description) {
          return {
            success: false,
            message:
              "Property description is required.",
          };
        }

        if (!address) {
          return {
            success: false,
            message:
              "Property address is required.",
          };
        }

        if (!city) {
          return {
            success: false,
            message: "City is required.",
          };
        }

        const price = Number(priceValue);

        if (
          !priceValue ||
          Number.isNaN(price) ||
          price <= 0
        ) {
          return {
            success: false,
            message:
              "Please enter a valid property price.",
          };
        }

        if (!propertyType) {
          return {
            success: false,
            message:
              "Property type is required.",
          };
        }

        if (!categoryId) {
          return {
            success: false,
            message:
              "Please select a property category.",
          };
        }

    
        const bedrooms =
          bedroomsValue
            ? Number(bedroomsValue)
            : undefined;

        const bathrooms =
          bathroomsValue
            ? Number(bathroomsValue)
            : undefined;

        const areaSqft =
          areaSqftValue
            ? Number(areaSqftValue)
            : undefined;

        if (
          bedrooms !== undefined &&
          (Number.isNaN(bedrooms) ||
            bedrooms < 0)
        ) {
          return {
            success: false,
            message:
              "Please enter a valid number of bedrooms.",
          };
        }

        if (
          bathrooms !== undefined &&
          (Number.isNaN(bathrooms) ||
            bathrooms < 0)
        ) {
          return {
            success: false,
            message:
              "Please enter a valid number of bathrooms.",
          };
        }

        if (
          areaSqft !== undefined &&
          (Number.isNaN(areaSqft) ||
            areaSqft <= 0)
        ) {
          return {
            success: false,
            message:
              "Please enter a valid area.",
          };
        }


        const payload = {
          title,
          description,
          address,
          city,

          ...(location
            ? { location }
            : {}),

          price,

          ...(bedrooms !== undefined
            ? { bedrooms }
            : {}),

          ...(bathrooms !== undefined
            ? { bathrooms }
            : {}),

          ...(areaSqft !== undefined
            ? { areaSqft }
            : {}),

          propertyType,
          categoryId,
        };


        try {
          const result =
            await createPropertyAction(
              payload
            );

          if (!result.success) {
            return {
              success: false,
              message:
                result.message ||
                "Failed to create property.",
              statusCode:
                result.statusCode,
            };
          }


          if (
            result.success &&
            result.data
          ) {
            const createdProperty =
              result.data as {
                id?: string;
              };

            if (createdProperty.id) {
              router.push(
                `/landlord/properties/${createdProperty.id}`
              );

              router.refresh();
            } else {
              router.push(
                "/landlord/properties"
              );

              router.refresh();
            }
          } else {
            router.push(
              "/landlord/properties"
            );

            router.refresh();
          }

          return {
            success: true,
            message:
              result.message ||
              "Property created successfully.",
            statusCode:
              result.statusCode,
            data: result.data,
          };
        } catch (error) {
          return {
            success: false,
            message:
              error instanceof Error
                ? error.message
                : "Something went wrong while creating the property.",
          };
        }
      },
      initialState
    );

  return (
    <form
      action={formAction}
      className="space-y-6"
    >
      

      {state.success && (
        <div className="flex items-start gap-3 rounded-xl border border-green-200 bg-green-50 p-4 text-green-700">
          <CheckCircle2 className="mt-0.5 h-5 w-5 shrink-0" />

          <div>
            <p className="font-medium">
              Property created successfully.
            </p>

            {state.message && (
              <p className="mt-1 text-sm">
                {state.message}
              </p>
            )}
          </div>
        </div>
      )}


      {!state.success &&
        state.message && (
          <div className="flex items-start gap-3 rounded-xl border border-destructive/30 bg-destructive/10 p-4 text-destructive">
            <AlertCircle className="mt-0.5 h-5 w-5 shrink-0" />

            <div>
              <p className="font-medium">
                Unable to create property
              </p>

              <p className="mt-1 text-sm">
                {state.message}
              </p>
            </div>
          </div>
        )}


      <section className="rounded-2xl border bg-background p-5 shadow-sm sm:p-6">
        <div className="mb-6">
          <h2 className="text-lg font-semibold">
            Basic Information
          </h2>

          <p className="mt-1 text-sm text-muted-foreground">
            Enter the basic information about
            your property.
          </p>
        </div>

        <div className="space-y-5">
         
          <div>
            <label
              htmlFor="title"
              className="mb-2 block text-sm font-medium"
            >
              Property Title
              <span className="ml-1 text-destructive">
                *
              </span>
            </label>

            <input
              id="title"
              name="title"
              type="text"
              placeholder="e.g. Modern 2 Bedroom Apartment"
              required
              disabled={isPending}
              className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          <div>
            <label
              htmlFor="description"
              className="mb-2 block text-sm font-medium"
            >
              Description
              <span className="ml-1 text-destructive">
                *
              </span>
            </label>

            <textarea
              id="description"
              name="description"
              rows={5}
              placeholder="Describe the property, facilities, nearby locations, and other important details..."
              required
              disabled={isPending}
              className="w-full resize-none rounded-lg border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>


          <div className="grid gap-5 sm:grid-cols-2">
         
            <div>
              <label
                htmlFor="propertyType"
                className="mb-2 block text-sm font-medium"
              >
                Property Type
                <span className="ml-1 text-destructive">
                  *
                </span>
              </label>

              <select
                id="propertyType"
                name="propertyType"
                required
                defaultValue=""
                disabled={isPending}
                className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <option value="" disabled>
                  Select property type
                </option>

                {propertyTypes.map(
                  (type) => (
                    <option
                      key={type.value}
                      value={type.value}
                    >
                      {type.label}
                    </option>
                  )
                )}
              </select>
            </div>


            <div>
              <label
                htmlFor="categoryId"
                className="mb-2 block text-sm font-medium"
              >
                Category
                <span className="ml-1 text-destructive">
                  *
                </span>
              </label>

              <select
                id="categoryId"
                name="categoryId"
                required
                defaultValue=""
                disabled={isPending}
                className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
              >
                <option value="" disabled>
                  Select category
                </option>

                {categories.map(
                  (category) => (
                    <option
                      key={category.id}
                      value={category.id}
                    >
                      {category.name}
                    </option>
                  )
                )}
              </select>
            </div>
          </div>
        </div>
      </section>


      <section className="rounded-2xl border bg-background p-5 shadow-sm sm:p-6">
        <div className="mb-6 flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <MapPin className="h-5 w-5" />
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              Location
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Add the location details of the
              property.
            </p>
          </div>
        </div>

        <div className="space-y-5">
          
          <div>
            <label
              htmlFor="address"
              className="mb-2 block text-sm font-medium"
            >
              Full Address
              <span className="ml-1 text-destructive">
                *
              </span>
            </label>

            <input
              id="address"
              name="address"
              type="text"
              placeholder="e.g. House 12, Road 5, Block B"
              required
              disabled={isPending}
              className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>

          <div className="grid gap-5 sm:grid-cols-2">
            <div>
              <label
                htmlFor="city"
                className="mb-2 block text-sm font-medium"
              >
                City
                <span className="ml-1 text-destructive">
                  *
                </span>
              </label>

              <input
                id="city"
                name="city"
                type="text"
                placeholder="e.g. Dhaka"
                required
                disabled={isPending}
                className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
              />
            </div>

            <div>
              <label
                htmlFor="location"
                className="mb-2 block text-sm font-medium"
              >
                Area / Location
              </label>

              <input
                id="location"
                name="location"
                type="text"
                placeholder="e.g. Mirpur 10"
                disabled={isPending}
                className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
              />
            </div>
          </div>
        </div>
      </section>

      <section className="rounded-2xl border bg-background p-5 shadow-sm sm:p-6">
        <div className="mb-6 flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
            <Building2 className="h-5 w-5" />
          </div>

          <div>
            <h2 className="text-lg font-semibold">
              Property Details
            </h2>

            <p className="mt-1 text-sm text-muted-foreground">
              Add rent and property size
              information.
            </p>
          </div>
        </div>

        <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">

          <div className="sm:col-span-2 lg:col-span-1">
            <label
              htmlFor="price"
              className="mb-2 block text-sm font-medium"
            >
              Monthly Rent
              <span className="ml-1 text-destructive">
                *
              </span>
            </label>

            <div className="relative">
              <span className="absolute left-3 top-1/2 -translate-y-1/2 text-sm text-muted-foreground">
                ৳
              </span>

              <input
                id="price"
                name="price"
                type="number"
                min="1"
                step="0.01"
                placeholder="25000"
                required
                disabled={isPending}
                className="w-full rounded-lg border bg-background py-3 pl-8 pr-4 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
              />
            </div>
          </div>


          <div>
            <label
              htmlFor="bedrooms"
              className="mb-2 block text-sm font-medium"
            >
              Bedrooms
            </label>

            <input
              id="bedrooms"
              name="bedrooms"
              type="number"
              min="0"
              step="1"
              placeholder="2"
              disabled={isPending}
              className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>


          <div>
            <label
              htmlFor="bathrooms"
              className="mb-2 block text-sm font-medium"
            >
              Bathrooms
            </label>

            <input
              id="bathrooms"
              name="bathrooms"
              type="number"
              min="0"
              step="1"
              placeholder="2"
              disabled={isPending}
              className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
 
          <div>
            <label
              htmlFor="areaSqft"
              className="mb-2 block text-sm font-medium"
            >
              Area (sqft)
            </label>

            <input
              id="areaSqft"
              name="areaSqft"
              type="number"
              min="1"
              step="1"
              placeholder="1200"
              disabled={isPending}
              className="w-full rounded-lg border bg-background px-4 py-3 text-sm outline-none transition focus:border-primary focus:ring-2 focus:ring-primary/20 disabled:cursor-not-allowed disabled:opacity-60"
            />
          </div>
        </div>
      </section>


      <div className="flex flex-col-reverse gap-3 sm:flex-row sm:justify-end">
        <button
          type="button"
          disabled={isPending}
          onClick={() =>
            router.push(
              "/landlord/properties"
            )
          }
          className="rounded-lg border px-5 py-3 text-sm font-medium transition-colors hover:bg-muted disabled:cursor-not-allowed disabled:opacity-50"
        >
          Cancel
        </button>

        <button
          type="submit"
          disabled={isPending}
          className="inline-flex items-center justify-center gap-2 rounded-lg bg-primary px-6 py-3 text-sm font-medium text-primary-foreground shadow-sm transition-opacity hover:opacity-90 disabled:cursor-not-allowed disabled:opacity-60"
        >
          {isPending ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Creating Property...
            </>
          ) : (
            <>
              <Building2 className="h-4 w-4" />
              Create Property
            </>
          )}
        </button>
      </div>
    </form>
  );
};

export default PropertyCreateForm;