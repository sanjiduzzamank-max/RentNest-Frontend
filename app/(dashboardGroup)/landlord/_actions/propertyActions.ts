
"use server";

import { cookies } from "next/headers";

export type PropertyStatus =
  | "AVAILABLE"
  | "UNAVAILABLE"
  | "RENTED"
  | "PENDING";

export type PropertyType =
  | "APARTMENT"
  | "HOUSE"
  | "ROOM"
  | "OFFICE"
  | "SHOP"
  | "OTHER"
  | string;

export type PropertyCategory = {
  id: string;
  name: string;
  description?: string | null;
};

export type PropertyLandlord = {
  id: string;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  role?: string;
};

export type Property = {
  id: string;
  title: string;
  description: string;
  price: number | string;
  city: string;
  location?: string | null;
  address: string;
  propertyType: PropertyType;
  status: PropertyStatus | string;
  bedrooms?: number | null;
  bathrooms?: number | null;
  areaSqft?: number | null;
  amenities?: string[];
  images?: string[];
  categoryId?: string;
  category?: PropertyCategory | null;
  landlordId?: string;
  landlord?: PropertyLandlord | null;
  createdAt: string;
  updatedAt: string;
  reviews?: unknown[];
  rentalRequests?: unknown[];
};

export type PropertyActionState = {
  success: boolean;
  message?: string;
  statusCode?: number;
  data?: Property | Property[];
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type CreatePropertyPayload = {
  title: string;
  description: string;
  price: number;
  city: string;
  location?: string;
  address: string;
  propertyType: string;
  bedrooms?: number;
  bathrooms?: number;
  areaSqft?: number;
  amenities?: string[];
  images?: string[];
  categoryId: string;
};

export type UpdatePropertyPayload = Partial<CreatePropertyPayload> & {
  status?: string;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;
const PROPERTY_API_URL = `${API_BASE_URL}/api/properties`;
const LANDLORD_PROPERTY_API_URL = `${API_BASE_URL}/api/landlord/properties`;

const getAuthHeaders = async () => {
  const cookieStore = await cookies();
  const accessToken = cookieStore.get("accessToken")?.value;

  if (!accessToken) return null;

  return {
    "Content-Type": "application/json",
    Authorization: `Bearer ${accessToken}`,
    Cookie: `accessToken=${accessToken}`,
  };
};

export const getAllPropertiesAction = async (
  query?: Record<string, string>
): Promise<PropertyActionState> => {
  try {
    const searchParams = new URLSearchParams(query || {});
    const url = searchParams.toString()
      ? `${PROPERTY_API_URL}?${searchParams.toString()}`
      : PROPERTY_API_URL;

    const response = await fetch(url, {
      method: "GET",
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result?.success) {
      return {
        success: false,
        message: result?.message || "Failed to fetch properties.",
        statusCode: response.status,
        data: [],
      };
    }

    return {
      success: true,
      message: result?.message || "Properties fetched successfully.",
      data: result?.data ?? [],
      meta: result?.meta,
    };
  } catch (error) {
    console.error("GET ALL PROPERTIES ERROR:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong while fetching properties.",
      data: [],
    };
  }
};

export const getMyPropertiesAction = async (): Promise<PropertyActionState> => {
  try {
    const headers = await getAuthHeaders();

    if (!headers) {
      return {
        success: false,
        message: "You must be logged in.",
        statusCode: 401,
        data: [],
      };
    }

    const response = await fetch(LANDLORD_PROPERTY_API_URL, {
      method: "GET",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result?.success) {
      return {
        success: false,
        message: result?.message || "Failed to fetch your properties.",
        statusCode: response.status,
        data: [],
      };
    }

    return {
      success: true,
      message: result?.message || "Properties fetched successfully.",
      data: result?.data ?? [],
      meta: result?.meta,
    };
  } catch (error) {
    console.error("GET MY PROPERTIES ERROR:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong while fetching your properties.",
      data: [],
    };
  }
};

export const getSinglePropertyAction = async (
  id: string
): Promise<{
  success: boolean;
  message?: string;
  statusCode?: number;
  data?: Property;
}> => {
  try {
    if (!id) {
      return {
        success: false,
        message: "Property ID is required.",
        statusCode: 400,
      };
    }

    const response = await fetch(`${PROPERTY_API_URL}/${id}`, {
      method: "GET",
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result?.success) {
      return {
        success: false,
        message: result?.message || "Failed to fetch property.",
        statusCode: response.status,
      };
    }

    return {
      success: true,
      message: result?.message || "Property fetched successfully.",
      data: result?.data?.property,
    };
  } catch (error) {
    console.error("GET SINGLE PROPERTY ERROR:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong while fetching the property.",
    };
  }
};

export const createPropertyAction = async (
  payload: CreatePropertyPayload
): Promise<PropertyActionState> => {
  try {
    const headers = await getAuthHeaders();

    if (!headers) {
      return {
        success: false,
        message: "You must be logged in.",
        statusCode: 401,
      };
    }

    const response = await fetch(LANDLORD_PROPERTY_API_URL, {
      method: "POST",
      headers,
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result?.success) {
      return {
        success: false,
        message: result?.message || "Failed to create property.",
        statusCode: response.status,
      };
    }

    return {
      success: true,
      message: result?.message || "Property created successfully.",
      statusCode: response.status,
      data: result?.data?.property,
    };
  } catch (error) {
    console.error("CREATE PROPERTY ERROR:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong while creating the property.",
    };
  }
};

export const updatePropertyAction = async (
  id: string,
  payload: UpdatePropertyPayload
): Promise<PropertyActionState> => {
  try {
    if (!id) {
      return {
        success: false,
        message: "Property ID is required.",
        statusCode: 400,
      };
    }

    const headers = await getAuthHeaders();

    if (!headers) {
      return {
        success: false,
        message: "You must be logged in.",
        statusCode: 401,
      };
    }

    const response = await fetch(`${LANDLORD_PROPERTY_API_URL}/${id}`, {
      method: "PUT",
      headers,
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result?.success) {
      return {
        success: false,
        message: result?.message || "Failed to update property.",
        statusCode: response.status,
      };
    }

    return {
      success: true,
      message: result?.message || "Property updated successfully.",
      statusCode: response.status,
      data: result?.data?.updatedProperty ?? result?.data?.property,
    };
  } catch (error) {
    console.error("UPDATE PROPERTY ERROR:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong while updating the property.",
    };
  }
};

export const deletePropertyAction = async (
  id: string
): Promise<PropertyActionState> => {
  try {
    if (!id) {
      return {
        success: false,
        message: "Property ID is required.",
        statusCode: 400,
      };
    }

    const headers = await getAuthHeaders();

    if (!headers) {
      return {
        success: false,
        message: "You must be logged in.",
        statusCode: 401,
      };
    }

    const response = await fetch(`${LANDLORD_PROPERTY_API_URL}/${id}`, {
      method: "DELETE",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result?.success) {
      return {
        success: false,
        message: result?.message || "Failed to delete property.",
        statusCode: response.status,
      };
    }

    return {
      success: true,
      message: result?.message || "Property deleted successfully.",
      statusCode: response.status,
      data: [],
    };
  } catch (error) {
    console.error("DELETE PROPERTY ERROR:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong while deleting the property.",
    };
  }
};