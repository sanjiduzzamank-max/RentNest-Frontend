
"use server";

import { cookies } from "next/headers";

export type UserProfile = {
  id: string;
  name: string;
  email: string;
  role: string;
  createdAt?: string;
  updatedAt?: string;
  profile?: {
    id: string;
    profilePhoto?: string | null;
    bio?: string | null;
    userId?: string;
    createdAt?: string;
    updatedAt?: string;
  } | null;
};

export type UpdateProfilePayload = {
  name?: string;
  email?: string;
  profilePhoto?: string;
  bio?: string;
};

export type ProfileActionState = {
  success: boolean;
  message?: string;
  statusCode?: number;
  data?: UserProfile;
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;
const USER_API_URL = `${API_BASE_URL}/api/user`;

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

export const getMyProfileAction = async (): Promise<ProfileActionState> => {
  try {
    const headers = await getAuthHeaders();

    if (!headers) {
      return {
        success: false,
        message: "You must be logged in.",
        statusCode: 401,
      };
    }

    const response = await fetch(`${USER_API_URL}/me`, {
      method: "GET",
      headers,
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result?.success) {
      return {
        success: false,
        message: result?.message || "Failed to fetch profile.",
        statusCode: response.status,
      };
    }

    return {
      success: true,
      message: result?.message || "Profile fetched successfully.",
      statusCode: response.status,
      data: result?.data?.profile,
    };
  } catch (error) {
    console.error("GET PROFILE ERROR:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong while fetching profile.",
    };
  }
};

export const updateMyProfileAction = async (
  payload: UpdateProfilePayload
): Promise<ProfileActionState> => {
  try {
    const headers = await getAuthHeaders();

    if (!headers) {
      return {
        success: false,
        message: "You must be logged in.",
        statusCode: 401,
      };
    }

    const response = await fetch(`${USER_API_URL}/my-profile`, {
      method: "PUT",
      headers,
      body: JSON.stringify(payload),
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result?.success) {
      return {
        success: false,
        message: result?.message || "Failed to update profile.",
        statusCode: response.status,
      };
    }

    return {
      success: true,
      message: result?.message || "Profile updated successfully.",
      statusCode: response.status,
      data: result?.data?.updatedProfile,
    };
  } catch (error) {
    console.error("UPDATE PROFILE ERROR:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong while updating profile.",
    };
  }
};