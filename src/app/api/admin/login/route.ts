import { NextResponse } from "next/server";
import {
  getAdminCookieName,
  getAdminCredentials,
  signAdminSession,
} from "@/lib/admin/adminAuth";

export async function POST(req: Request) {
  const credentials = getAdminCredentials();
  const body = (await req.json()) as { user?: string; password?: string };

  const user = body.user?.trim() ?? "";
  const password = body.password?.trim() ?? "";

  if (
    !credentials.user ||
    !credentials.password ||
    user !== credentials.user ||
    password !== credentials.password
  ) {
    return NextResponse.json(
      { message: "Usuário ou senha inválidos." },
      { status: 401 }
    );
  }

  const token = await signAdminSession({ user });
  const res = NextResponse.json({ ok: true });

  res.cookies.set(getAdminCookieName(), token, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/admin",
    maxAge: 60 * 60 * 24 * 30,
  });

  return res;
}

