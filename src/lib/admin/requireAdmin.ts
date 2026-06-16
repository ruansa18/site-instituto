import { cookies } from "next/headers";
import { redirect } from "next/navigation";
import { getAdminCookieName, verifyAdminSession } from "@/lib/admin/adminAuth";

export async function requireAdmin() {
  const cookieStore = await cookies();
  const token = cookieStore.get(getAdminCookieName())?.value;
  if (!token) redirect("/admin/login");

  const payload = await verifyAdminSession(token);
  if (!payload) redirect("/admin/login");

  return payload;
}

