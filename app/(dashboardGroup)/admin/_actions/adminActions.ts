
"use server";

import { cookies } from "next/headers";

export type UserStatus = "ACTIVE" | "INACTIVE" | "BANNED" | string;

export type UserRole = "ADMIN" | "LANDLORD" | "TENANT" | string;

export type AdminUser = {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  userStatus: UserStatus;
  phone?: string | null;
  createdAt: string;
  updatedAt: string;
};

export type AdminProperty = {
  id: string;
  title: string;
  description?: string;
  price: number | string;
  city: string;
  location?: string | null;
  address?: string;
  propertyType?: string;
  status?: string;
  bedrooms?: number | null;
  bathrooms?: number | null;
  areaSqft?: number | null;
  amenities?: string[];
  images?: string[];
  categoryId?: string;
  category?: {
    id: string;
    name: string;
    description?: string | null;
  } | null;
  landlordId?: string;
  landlord?: {
    id: string;
    name?: string | null;
    email?: string | null;
    phone?: string | null;
    role?: string;
    userStatus?: string;
  } | null;
  createdAt: string;
  updatedAt: string;
};

export type AdminTenant = {
  id: string;
  name?: string | null;
  email?: string | null;
  phone?: string | null;
  role?: string;
};

export type AdminRentalRequest = {
  id: string;
  tenantId: string;
  propertyId: string;
  moveInDate: string;
  message?: string | null;
  status: string;
  createdAt: string;
  updatedAt?: string;
  tenant?: AdminTenant | null;
  property?: AdminProperty | null;
  payments?: unknown[];
  review?: unknown | null;
};

export type AdminActionState<T = unknown> = {
  success: boolean;
  message?: string;
  statusCode?: number;
  data?: T;
  meta?: {
    page: number;
    limit: number;
    total: number;
    totalPages: number;
  };
};

export type AdminProfile = {
  id: string;
  name: string;
  email: string;
  role: string;
  userStatus: string;
  phone?: string | null;
  createdAt?: string;
  updatedAt?: string;
  profile?: {
    id?: string;
    profilePhoto?: string | null;
    bio?: string | null;
  } | null;
};

export type UpdateAdminProfilePayload = {
  name?: string;
  email?: string;
  profilePhoto?: string | null;
  bio?: string | null;
};

const API_BASE_URL =
  process.env.NEXT_PUBLIC_API_URL;
const ADMIN_API_URL = `${API_BASE_URL}/api/admin`;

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

export const getAllUsersAction = async (): Promise<
  AdminActionState<AdminUser[]>
> => {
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

    const response = await fetch(`${ADMIN_API_URL}/users`, {
      method: "GET",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result?.success) {
      return {
        success: false,
        message: result?.message || "Failed to fetch users.",
        statusCode: response.status,
        data: [],
      };
    }

    return {
      success: true,
      message: result?.message || "Users fetched successfully.",
      statusCode: response.status,
      data: result?.data ?? [],
    };
  } catch (error) {
    console.error("GET ALL USERS ERROR:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong while fetching users.",
      data: [],
    };
  }
};

export const updateUserStatusAction = async (
  userId: string,
  userStatus: UserStatus
): Promise<AdminActionState<AdminUser>> => {
  try {
    if (!userId) {
      return {
        success: false,
        message: "User ID is required.",
        statusCode: 400,
      };
    }

    if (!userStatus) {
      return {
        success: false,
        message: "User status is required.",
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

    const response = await fetch(`${ADMIN_API_URL}/users/${userId}`, {
      method: "PATCH",
      headers,
      body: JSON.stringify({ userStatus }),
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result?.success) {
      return {
        success: false,
        message: result?.message || "Failed to update user status.",
        statusCode: response.status,
      };
    }

    return {
      success: true,
      message: result?.message || "User status updated successfully.",
      statusCode: response.status,
      data: result?.data,
    };
  } catch (error) {
    console.error("UPDATE USER STATUS ERROR:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong while updating user status.",
    };
  }
};

export const getAllAdminPropertiesAction = async (
  query?: Record<string, string>
): Promise<AdminActionState<AdminProperty[]>> => {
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

    const searchParams = new URLSearchParams(query || {});
    const url = searchParams.toString()
      ? `${ADMIN_API_URL}/properties?${searchParams.toString()}`
      : `${ADMIN_API_URL}/properties`;

    const response = await fetch(url, {
      method: "GET",
      headers,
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
      statusCode: response.status,
      data: result?.data ?? [],
      meta: result?.meta,
    };
  } catch (error) {
    console.error("GET ADMIN PROPERTIES ERROR:", error);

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

export const getAllAdminRentalRequestsAction = async (): Promise<
  AdminActionState<AdminRentalRequest[]>
> => {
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

    const response = await fetch(`${ADMIN_API_URL}/rentals`, {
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
      data: result?.data ?? [],
    };
  } catch (error) {
    console.error("GET ADMIN RENTAL REQUESTS ERROR:", error);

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

export const getAdminProfileAction = async (): Promise<
  AdminActionState<AdminProfile>
> => {
  try {
    const headers = await getAuthHeaders();

    if (!headers) {
      return {
        success: false,
        message: "You must be logged in.",
        statusCode: 401,
      };
    }

    const response = await fetch(`${API_BASE_URL}/api/user/me`, {
      method: "GET",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result?.success) {
      return {
        success: false,
        message: result?.message || "Failed to fetch admin profile.",
        statusCode: response.status,
      };
    }

    return {
      success: true,
      message: result?.message || "Admin profile fetched successfully.",
      statusCode: response.status,
      data: result?.data?.profile ?? result?.data,
    };
  } catch (error) {
    console.error("GET ADMIN PROFILE ERROR:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong while fetching admin profile.",
    };
  }
};

export const updateAdminProfileAction = async (
  payload: UpdateAdminProfilePayload
): Promise<AdminActionState<AdminProfile>> => {
  try {
    const headers = await getAuthHeaders();

    if (!headers) {
      return {
        success: false,
        message: "You must be logged in.",
        statusCode: 401,
      };
    }

    const response = await fetch(`${API_BASE_URL}/api/user/my-profile`, {
      method: "PUT",
      headers,
      body: JSON.stringify({
        name: payload.name,
        email: payload.email,
        profilePhoto: payload.profilePhoto,
        bio: payload.bio,
      }),
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result?.success) {
      return {
        success: false,
        message: result?.message || "Failed to update admin profile.",
        statusCode: response.status,
      };
    }

    return {
      success: true,
      message: result?.message || "Admin profile updated successfully.",
      statusCode: response.status,
      data: result?.data?.updatedProfile ?? result?.data,
    };
  } catch (error) {
    console.error("UPDATE ADMIN PROFILE ERROR:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong while updating admin profile.",
    };
  }
};