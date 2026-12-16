import { NextResponse, type NextRequest } from "next/server";
import {
  INTERVIEW_SESSION_COOKIE,
  INTERVIEW_ID_COOKIE,
  ROUTES,
} from "./constants/routes";

export function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;
  const sessionToken = request.cookies.get(INTERVIEW_SESSION_COOKIE)?.value;
  const interviewId = request.cookies.get(INTERVIEW_ID_COOKIE)?.value;

  if (pathname === ROUTES.home) {
    return NextResponse.redirect(new URL(ROUTES.interview_setup, request.url));
  }

  const isProtectedRoute =
    pathname === ROUTES.interview_room || pathname === ROUTES.feedback;

  if (isProtectedRoute && (!sessionToken || !interviewId)) {
    return NextResponse.redirect(new URL(ROUTES.interview_setup, request.url));
  }

  return NextResponse.next();
}

export const config = {
  matcher: ["/", "/interview-room", "/feedback"],
};
