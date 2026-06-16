import { SignJWT, jwtVerify } from "jose";

const ADMIN_COOKIE_NAME = "reconstruir_admin";

function getSecret() {
  const secret = process.env.ADMIN_JWT_SECRET;
  return new TextEncoder().encode(secret ?? "dev-admin-secret");
}

export type AdminJwtPayload = {
  sub: "admin";
  user: string;
};

export function getAdminCookieName() {
  return ADMIN_COOKIE_NAME;
}

export async function signAdminSession({ user }: { user: string }) {
  const secret = getSecret();
  return new SignJWT({ sub: "admin", user } satisfies AdminJwtPayload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("30d")
    .sign(secret);
}

export async function verifyAdminSession(token: string) {
  const secret = getSecret();
  const { payload } = await jwtVerify<AdminJwtPayload>(token, secret, {
    algorithms: ["HS256"],
  });

  if (payload.sub !== "admin") return null;
  return payload;
}

export function getAdminCredentials() {
  return {
    user: process.env.ADMIN_USER ?? "",
    password: process.env.ADMIN_PASSWORD ?? "",
  };
}

