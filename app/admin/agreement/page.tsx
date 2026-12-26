import { redirect } from "next/navigation";
import { AdminNav } from "@/components/admin/AdminNav";
import { AgreementEditor } from "@/components/admin/AgreementEditor";
import { currentAdmin } from "@/lib/admin/security";
import "./agreement.css";

export default async function AgreementPage() {
  if (!(await currentAdmin())) redirect("/admin/sign-in/");

  return (
    <>
      <AdminNav />
      <AgreementEditor />
    </>
  );
}
