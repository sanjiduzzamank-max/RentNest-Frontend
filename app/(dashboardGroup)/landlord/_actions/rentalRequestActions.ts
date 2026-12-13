
"use server";

import { cookies } from "next/headers";

export type RentalRequestStatus = "PENDING" | "APPROVED" | "REJECTED";

export type RentalRequestTenant = {
  id: string;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  role?: string;
};

export type RentalRequestCategory = {
  id: string;
  name: string;
  description?: string | null;
};

export type RentalRequestProperty = {
  id: string;
  title: string;
  description?: string | null;
  price: number | string;
  city?: string | null;
  location?: string | null;
  address?: string | null;
  propertyType?: string;
  status?: string;
  images?: string[];
  category?: RentalRequestCategory | null;
};

export type RentalRequest = {
  id: string;
  propertyId: string;
  tenantId: string;
  moveInDate: string;
  message?: string | null;
  status: RentalRequestStatus | string;
  createdAt: string;
  updatedAt: string;
  tenant?: RentalRequestTenant | null;
  property?: RentalRequestProperty | null;
};

export type RentalRequestActionState = {
  success: boolean;
  message?: string;
  statusCode?: number;
  data?: RentalRequest | RentalRequest[];
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;
const RENTAL_API_URL = `${API_BASE_URL}/api/rentals`;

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

export const getLandlordRentalRequestsAction = async (): Promise<RentalRequestActionState> => {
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

    const response = await fetch(`${RENTAL_API_URL}/landlord/requests`, {
      method: "GET",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result?.success) {
      return {
        success: false,
        message: result?.message || "Failed to fetch rental requests.",
        statusCode: response.status,
        data: [],
      };
    }

    return {
      success: true,
      message: result?.message || "Rental requests fetched successfully.",
      statusCode: response.status,
      data: result?.data?.rentalRequests ?? [],
    };
  } catch (error) {
    console.error("GET LANDLORD RENTAL REQUESTS ERROR:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong while fetching rental requests.",
      data: [],
    };
  }
};

export const updateRentalRequestStatusAction = async (
  id: string,
  status: "APPROVED" | "REJECTED"
): Promise<RentalRequestActionState> => {
  try {
    if (!id) {
      return {
        success: false,
        message: "Rental Request ID is required.",
        statusCode: 400,
      };
    }

    if (status !== "APPROVED" && status !== "REJECTED") {
      return {
        success: false,
        message: "Status must be APPROVED or REJECTED.",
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

    const response = await fetch(`${RENTAL_API_URL}/landlord/requests/${id}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify({ status }),
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result?.success) {
      return {
        success: false,
        message:
          result?.message ||
          `Failed to ${status === "APPROVED" ? "approve" : "reject"} rental request.`,
        statusCode: response.status,
      };
    }

    return {
      success: true,
      message: result?.message || "Rental request updated successfully.",
      statusCode: response.status,
      data: result?.data?.updatedRentalRequest,
    };
  } catch (error) {
    console.error("UPDATE RENTAL REQUEST STATUS ERROR:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong while updating the rental request.",
    };
  }
};

export const approveRentalRequestAction = async (
  id: string
): Promise<RentalRequestActionState> => {
  return updateRentalRequestStatusAction(id, "APPROVED");
};

export const rejectRentalRequestAction = async (
  id: string
): Promise<RentalRequestActionState> => {
  return updateRentalRequestStatusAction(id, "REJECTED");
};