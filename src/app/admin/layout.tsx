import { redirect } from "next/navigation";
import { isAdminAuthenticated } from "@/lib/auth/admin";

export default async function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  if (!(await isAdminAuthenticated())) {
    redirect("/adminlogin");
  }

  return <>{children}</>;
}
