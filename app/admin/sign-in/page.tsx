import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/admin/security";
import { configured } from "@/lib/admin/backend";
import { SignIn } from "@/components/admin/SignIn";
export default async function SignInPage() {
  if (await currentAdmin()) redirect("/admin/projects/");
  return (
    <div className="mx-auto max-w-md">
      <h1 className="text-3xl font-bold">Admin sign in</h1>
      <p className="mt-2 text-content-muted">
        For the authorized website Admin only.
      </p>
      {configured() && process.env.ADMIN_USER_ID ? (
        <SignIn />
      ) : (
        <p role="status" className="card mt-6">
          Admin services are not configured. Follow the server setup guide to
          enable sign-in.
        </p>
      )}
    </div>
  );
}
