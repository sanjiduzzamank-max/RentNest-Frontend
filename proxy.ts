
import type { JwtPayload } from "jsonwebtoken";
import type { NextRequest } from "next/server";
import { NextResponse } from "next/server";
import { getNewAccessToken } from "./services/refreshToken";
import { jwtUtils } from "./utils/jwt";

const AUTH_ROUTES = ["/login", "/register"];

const PUBLIC_ROUTES = ["/", "/properties", "/auth"];

const getDashboardByRole = (role: string | null) => {
  switch (role) {
    case "TENANT":
      return "/tenant/dashboard";
    case "LANDLORD":
      return "/landlord/dashboard";
    case "ADMIN":
      return "/admin/dashboard";
    default:
      return "/";
  }
};

export async function proxy(request: NextRequest) {
  const pathname = request.nextUrl.pathname;

  let accessToken = request.cookies.get("accessToken")?.value;
  const refreshToken = request.cookies.get("refreshToken")?.value;

  let decodedAccessToken = accessToken
    ? jwtUtils.verifyToken(
        accessToken,
        process.env.JWT_ACCESS_SECRET as string
      )
    : null;

  const decodedRefreshToken = refreshToken
    ? jwtUtils.verifyToken(
        refreshToken,
        process.env.JWT_REFRESH_SECRET as string
      )
    : null;

  let tokenRefreshed = false;

  if (
    (!decodedAccessToken || !decodedAccessToken.success) &&
    decodedRefreshToken?.success
  ) {
    const result = await getNewAccessToken();

    if (result.success && result.data?.accessToken) {
      accessToken = result.data.accessToken;
      tokenRefreshed = true;

      decodedAccessToken = jwtUtils.verifyToken(
        accessToken as string,
        process.env.JWT_ACCESS_SECRET as string
      );
    }
  }

  let userRole: string | null = null;

  if (decodedAccessToken?.success && decodedAccessToken.data) {
    userRole =
      (decodedAccessToken.data as JwtPayload).role?.toString() ?? null;
  }

  const isAuthRoute = AUTH_ROUTES.some(
    (route) =>
      pathname === route || pathname.startsWith(`${route}/`)
  );

  const isPublicRoute = PUBLIC_ROUTES.some(
    (route) =>
      pathname === route || pathname.startsWith(`${route}/`)
  );

  const hasValidAccessToken =
    decodedAccessToken?.success === true;

  const hasValidRefreshToken =
    decodedRefreshToken?.success === true;

  if (
    (hasValidAccessToken || hasValidRefreshToken) &&
    userRole &&
    isAuthRoute
  ) {
    return NextResponse.redirect(
      new URL(getDashboardByRole(userRole), request.url)
    );
  }

  if (
    !hasValidAccessToken &&
    !hasValidRefreshToken &&
    !isPublicRoute &&
    !isAuthRoute
  ) {
    const loginUrl = new URL("/login", request.url);

    loginUrl.searchParams.set("redirectTo", pathname);

    return NextResponse.redirect(loginUrl);
  }

  if (pathname.startsWith("/tenant") && userRole !== "TENANT") {
    return NextResponse.redirect(
      new URL("/not-found", request.url)
    );
  }

  if (pathname.startsWith("/landlord") && userRole !== "LANDLORD") {
    return NextResponse.redirect(
      new URL("/not-found", request.url)
    );
  }

  if (pathname.startsWith("/admin") && userRole !== "ADMIN") {
    return NextResponse.redirect(
      new URL("/not-found", request.url)
    );
  }

  const response = NextResponse.next();

  if (
    tokenRefreshed &&
    accessToken &&
    accessToken !== request.cookies.get("accessToken")?.value
  ) {
    response.cookies.set("accessToken", accessToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      maxAge: 60 * 60 * 24,
      path: "/",
    });
  }

  return response;
}

export const config = {
  matcher: [
    "/((?!api|_next/static|_next/image|favicon.ico|.*\\.png$|.*\\.jpg$|.*\\.jpeg$|.*\\.svg$|.*\\.webp$).*)",
  ],
};




























