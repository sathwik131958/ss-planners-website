import { createClient } from "@supabase/supabase-js";
import { backend, configured } from "@/lib/admin/backend";
import {
  createSession,
  endSession,
  HttpError,
  jsonBody,
  rateLimit,
  sameOrigin,
} from "@/lib/admin/security";
import { failure, result } from "@/lib/admin/http";
export async function POST(request: Request) {
  try {
    sameOrigin(request);
    if (
      !configured() ||
      !process.env.SUPABASE_ANON_KEY ||
      !process.env.ADMIN_USER_ID
    )
      throw new HttpError(503, "Admin sign-in has not been configured yet.");
    // A shared limit cannot be bypassed by changing the sign-in identifier.
    await rateLimit("admin-signin", 10, 300);
    const body = await jsonBody(request, 4096);
    const identifier = typeof body.identifier === "string" ? body.identifier.trim() : typeof body.email === "string" ? body.email.trim() : "";
    const compactPhone = identifier.replace(/[\s()-]/g, "");
    const phone = /^\d{10}$/.test(compactPhone) ? `+91${compactPhone}` : compactPhone;
    const isEmail = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(identifier);
    const isPhone = /^\+[1-9]\d{7,14}$/.test(phone);
    if (
      typeof body.password !== "string" ||
      (!isEmail && !isPhone) ||
      identifier.length > 254 ||
      body.password.length > 256
    )
      throw new HttpError(400, "Enter an email or phone number and password.");
    const auth = createClient(
      process.env.SUPABASE_URL!,
      process.env.SUPABASE_ANON_KEY,
      { auth: { persistSession: false, autoRefreshToken: false } },
    );
    let email = identifier;
    if (isPhone) {
      const account = await backend().auth.admin.getUserById(process.env.ADMIN_USER_ID);
      const user = account.data.user;
      if (account.error || !user?.phone_confirmed_at || user.phone?.replace(/\D/g, "") !== phone.replace(/\D/g, "") || !user.email)
        throw new HttpError(401, "The sign-in details were not accepted.");
      email = user.email;
    }
    const credentials = { email, password: body.password };
    const { data, error } = await auth.auth.signInWithPassword(credentials);
    if (error || data.user?.id !== process.env.ADMIN_USER_ID)
      throw new HttpError(401, "The sign-in details were not accepted.");
    await createSession(data.user.id);
    return result({ ok: true });
  } catch (error) {
    return failure(error);
  }
}
export async function DELETE(request: Request) {
  try {
    sameOrigin(request);
    await endSession();
    return result({ ok: true });
  } catch (error) {
    return failure(error);
  }
}
