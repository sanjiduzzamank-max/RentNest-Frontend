"use server";

import { cookies } from "next/headers";

export const logout = async () => {
    const cookieStore = await cookies();

    cookieStore.delete("accessToken");
    cookieStore.delete("refreshToken");

    return {
        success: true,
        message: "Logged out successfully",
    };
};