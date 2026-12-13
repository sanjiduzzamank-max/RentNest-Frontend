
"use server";

import { cookies } from "next/headers";

export const getNewAccessToken = async () => {
  const cookieStore = await cookies();
  const refreshToken = cookieStore.get("refreshToken")?.value;

  if (!refreshToken) {
    return {
      success: false,
      message: "Refresh token not found!",
    };
  }

  try {
    const res = await fetch(
      `${process.env.BACKEND_API_URL}/api/auth/refresh-token`,
      {
        method: "POST",
        headers: {
          Cookie: `refreshToken=${refreshToken}`,
        },
        cache: "no-store",
      }
    );

    const result = await res.json();

    if (!res.ok || !result.success) {
      cookieStore.delete("accessToken");
      cookieStore.delete("refreshToken");

      return {
        success: false,
        message: result.message || "Failed to refresh access token!",
      };
    }

    const newAccessToken = result.data?.accessToken;

    if (!newAccessToken) {
      cookieStore.delete("accessToken");
      cookieStore.delete("refreshToken");

      return {
        success: false,
        message: "New access token not received!",
      };
    }

    cookieStore.set("accessToken", newAccessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24,
      path: "/",
    });

    return {
      success: true,
      data: {
        accessToken: newAccessToken,
      },
    };
  } catch {
    return {
      success: false,
      message: "Failed to refresh access token!",
    };
  }
};