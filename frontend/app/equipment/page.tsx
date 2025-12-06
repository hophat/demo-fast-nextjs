import Link from "next/link";

import { EquipmentTable } from "@/components/EquipmentTable";
import { getEquipmentList } from "@/lib/api";
import type { Equipment } from "@/types/equipment";

export const dynamic = "force-dynamic";

export default async function EquipmentListPage() {
  let equipment: Equipment[] = [];
  try {
    equipment = await getEquipmentList();
  } catch (error) {
    console.error("Failed to fetch equipment:", error);
  }
  
  const apiBaseUrl = process.env.NEXT_PUBLIC_API_BASE_URL ?? "http://localhost:8000";

  return (
    <main>
      <nav>
        <h1>Danh sách thiết bị</h1>
        <Link href="/equipment/new" className="button button-primary">
          Thêm thiết bị
        </Link>
      </nav>

      <EquipmentTable initialEquipment={equipment} apiBaseUrl={apiBaseUrl} />
    </main>
  );
}
