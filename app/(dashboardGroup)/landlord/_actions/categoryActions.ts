

"use server";

import { cookies } from "next/headers";

export type Category = {
  id: string;
  name: string;
  description: string | null;
  createdAt: string;
  updatedAt: string;
};

export type CategoryActionState = {
  success: boolean;
  message?: string;
  data?: Category[];
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const getAllCategoriesAction = async (): Promise<CategoryActionState> => {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;

    const response = await fetch(`${API_BASE_URL}/api/categories`, {
      method: "GET",
      headers: accessToken
        ? {
            Authorization: `Bearer ${accessToken}`,
          }
        : {},
      cache: "no-store",
    });

    const result = await response.json();

    if (!response.ok || !result?.success) {
      return {
        success: false,
        message: result?.message || "Failed to fetch categories.",
        data: [],
      };
    }

    return {
      success: true,
      message: result?.message || "Categories fetched successfully.",
      data: result?.data?.categories ?? [],
    };
  } catch (error) {
    console.error("GET ALL CATEGORIES ERROR:", error);

    return {
      success: false,
      message:
        error instanceof Error
          ? error.message
          : "Something went wrong while fetching categories.",
      data: [],
    };
  }
};