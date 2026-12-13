
"use server";

import { cookies } from "next/headers";
import { redirect } from "next/navigation";

type AuthActionState = {
  success: boolean;
  message?: string;
  statusCode?: number;
};

export const registerAction = async (
  prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> => {
  const name = formData.get("name");
  const email = formData.get("email");
  const password = formData.get("password");
  const role = formData.get("role");
  const profilePhoto = formData.get("profilePhoto");

  const payload = {
    name,
    email,
    password,
    role,
    profilePhoto:
      typeof profilePhoto === "string" && profilePhoto.trim() !== ""
        ? profilePhoto
        : undefined,
  };

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/api/auth/register`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    }
  );

  const result = await res.json();

  if (!res.ok || !result.success) {
    let errorMessage = result.message || "Registration failed!";

    if (
      errorMessage.includes("depends on one or more records") ||
      errorMessage.includes("P2025")
    ) {
      errorMessage = "User registration failed due to invalid data.";
    }

    return {
      success: false,
      message: errorMessage,
      statusCode: result.statusCode,
    };
  }

  redirect("/login");
};

export const loginAction = async (
  prevState: AuthActionState,
  formData: FormData
): Promise<AuthActionState> => {
  const email = formData.get("email");
  const password = formData.get("password");

  const payload = {
    email,
    password,
  };

  const res = await fetch(
    `${process.env.BACKEND_API_URL}/api/auth/login`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(payload),
      cache: "no-store",
    }
  );

  const result = await res.json();

  if (!res.ok || !result.success) {
    let errorMessage = result.message || "Login failed!";

    if (
      errorMessage.includes("depends on one or more records") ||
      errorMessage.includes("P2025")
    ) {
      errorMessage =
        "User not found! Please check your credentials or register first.";
    }

    return {
      success: false,
      message: errorMessage,
      statusCode: result.statusCode,
    };
  }

  const accessToken = result.data?.accessToken;
  const refreshToken = result.data?.refreshToken;

  if (!accessToken || !refreshToken) {
    return {
      success: false,
      message: "Authentication tokens not received!",
    };
  }

  const cookieStore = await cookies();

  cookieStore.set("accessToken", accessToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24,
    path: "/",
  });

  cookieStore.set("refreshToken", refreshToken, {
    httpOnly: true,
    secure: process.env.NODE_ENV === "production",
    sameSite: "lax",
    maxAge: 60 * 60 * 24 * 7,
    path: "/",
  });

  
  const profileRes = await fetch(
    `${process.env.BACKEND_API_URL}/api/user/me`,
    {
      method: "GET",
      headers: {
        Authorization: `Bearer ${accessToken}`,
        Cookie: `accessToken=${accessToken}`,
      },
      cache: "no-store",
    }
  );

  const profileResult = await profileRes.json();

  if (!profileRes.ok || !profileResult.success) {
    cookieStore.delete("accessToken");
    cookieStore.delete("refreshToken");

    let errorMessage =
      profileResult.message || "Failed to fetch user profile!";

    if (
      errorMessage.includes("depends on one or more records") ||
      errorMessage.includes("P2025")
    ) {
      errorMessage = "User profile not found.";
    }

    return {
      success: false,
      message: errorMessage,
    };
  }

  
  const userObj = profileResult.data?.profile;
  const role = userObj?.role || userObj?.user?.role || profileResult.data?.role;

  if (role === "TENANT") {
    redirect("/tenant/dashboard");
  }

  if (role === "LANDLORD") {
    redirect("/landlord/dashboard");
  }

  if (role === "ADMIN") {
    redirect("/admin/dashboard");
  }

  return {
    success: false,
    message: `Invalid user role (${role || "Unknown"})!`,
  };
};

export const logoutAction = async () => {
  const cookieStore = await cookies();

  cookieStore.delete("accessToken");
  cookieStore.delete("refreshToken");

  redirect("/");
};

export const getMeAction = async () => {
  try {
    const cookieStore = await cookies();
    const accessToken = cookieStore.get("accessToken")?.value;

    if (!accessToken) {
      return null;
    }

    
    const response = await fetch(
      `${process.env.BACKEND_API_URL}/api/user/me`,
      {
        method: "GET",
        headers: {
          Authorization: `Bearer ${accessToken}`,
          Cookie: `accessToken=${accessToken}`,
        },
        cache: "no-store",
      }
    );

    if (!response.ok) {
      return null;
    }

    const result = await response.json();

    if (!result?.success || !result?.data?.profile) {
      return null;
    }

    return result;
  } catch {
    return null;
  }
};