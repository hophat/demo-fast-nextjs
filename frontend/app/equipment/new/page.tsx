import { EquipmentForm } from "@/components/EquipmentForm";
import { createEquipmentAction } from "@/app/equipment/actions";

export default function EquipmentCreatePage() {
  return (
    <main>
      <h1>Thêm thiết bị</h1>
      <EquipmentForm action={createEquipmentAction} submitLabel="Thêm mới" />
    </main>
  );
}
