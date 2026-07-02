import { SignJWT, jwtVerify } from "jose";

const secret = () => new TextEncoder().encode(process.env.JWT_SECRET || "fallback_dev_secret_change_me");

export async function signAdminToken(payload) {
  return await new SignJWT(payload)
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime("7d")
    .sign(secret());
}

export async function verifyAdminToken(token) {
  try {
    const { payload } = await jwtVerify(token, secret());
    return payload;
  } catch (err) {
    return null;
  }
}

export const ADMIN_COOKIE_NAME = "mb_admin_session";

// Helper for API routes (Node runtime) to check the admin cookie.
export async function requireAdmin(req) {
  const cookieHeader = req.headers.cookie || "";
  const match = cookieHeader
    .split(";")
    .map((c) => c.trim())
    .find((c) => c.startsWith(`${ADMIN_COOKIE_NAME}=`));
  if (!match) return null;
  const token = match.split("=")[1];
  const payload = await verifyAdminToken(token);
  return payload;
}
