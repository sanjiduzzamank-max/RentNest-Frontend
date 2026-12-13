"use server";

import { cookies } from "next/headers";

const API_BASE_URL = process.env.BACKEND_API_URL;

export type LandlordDashboardData = {
  stats: {
    totalProperties: number;
    available: number;
    rented: number;
    pendingRequests: number;
  };
  recentProperties: Array<{
    id: string;
    title: string;
    description?: string;
    location: string;
    price: number;
    status: string;
    image?: string | null;
  }>;
};

type LandlordDashboardResponse = {
  success: boolean;
  message: string;
  data: LandlordDashboardData | null;
};

export async function getLandlordDashboardAction(): Promise<LandlordDashboardResponse> {
  try {
    if (!API_BASE_URL) {
      return {
        success: false,
        message: "Backend API URL is not configured.",
        data: null,
      };
    }

    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;

    if (!accessToken) {
      return {
        success: false,
        message: "You must be logged in.",
        data: null,
      };
    }

    const response = await fetch(
      `${API_BASE_URL}/api/rentals/landlord/dashboard`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          "Content-Type": "application/json",
        },
        cache: "no-store",
      }
    );

    const result = await response.json();

    if (!response.ok || !result?.success) {
      return {
        success: false,
        message:
          result?.message || "Failed to load landlord dashboard.",
        data: null,
      };
    }

    return {
      success: true,
      message:
        result?.message || "Landlord dashboard fetched successfully.",
      data: result.data as LandlordDashboardData,
    };
  } catch (error) {
    console.error("GET LANDLORD DASHBOARD ERROR:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong while loading dashboard.",
      data: null,
    };
  }
}