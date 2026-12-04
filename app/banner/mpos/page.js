import { AdminPageShell } from "@/components/layout/admin-page-shell";
import { MposBannerList } from "@/components/banner/mpos-banner-list";

export const metadata = { title: "배너 - MPOS" };

export default function BannerMposPage() {
  return (
    <AdminPageShell title="MPOS" parent="배너">
      <MposBannerList />
    </AdminPageShell>
  );
}