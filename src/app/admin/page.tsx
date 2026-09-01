import { redirect } from "next/navigation";
import { isAdmin } from "@/lib/auth";
import { AdminDesk } from "@/components/admin/AdminDesk";

export const dynamic = "force-dynamic";

export default async function AdminPage() {
  if (!(await isAdmin())) redirect("/admin/login");
  return <AdminDesk />;
}
