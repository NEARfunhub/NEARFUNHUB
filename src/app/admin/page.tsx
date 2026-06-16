import { PageContainer } from "@/components/layout/page-container";
import { AdminPanel } from "@/components/admin/admin-panel";
import { getAdminStore } from "@/lib/actions/admin-ecosystem";

export default async function AdminPage() {
  const store = await getAdminStore();

  return (
    <PageContainer className="py-10 sm:py-14">
      <AdminPanel store={store} />
    </PageContainer>
  );
}
