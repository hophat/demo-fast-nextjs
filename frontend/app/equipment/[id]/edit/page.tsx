import { notFound } from "next/navigation";

import { EquipmentForm } from "@/components/EquipmentForm";
import { getEquipment } from "@/lib/api";
import { updateEquipmentAction } from "@/app/equipment/actions";

interface EquipmentEditPageProps {
  params: { id: string };
}

async function UpdateEquipmentForm({ equipmentId }: { equipmentId: number }) {
  let equipment;
  try {
    equipment = await getEquipment(equipmentId);
  } catch (error) {
    console.error("Error fetching equipment:", error);
    notFound();
  }

  if (!equipment) {
    notFound();
  }

  async function handleUpdate(state: any, formData: FormData) {
    "use server";
    return updateEquipmentAction(equipmentId, state, formData);
  }

  return (
    <EquipmentForm
      action={handleUpdate}
      submitLabel="Cập nhật"
      initialValues={{
        name: equipment.name,
        code: equipment.code,
        status: equipment.status,
      }}
    />
  );
}

export default async function EquipmentEditPage({ params }: EquipmentEditPageProps) {
  const { id } = params;
  const equipmentId = Number(id);

  if (Number.isNaN(equipmentId)) {
    notFound();
  }

  return (
    <main>
      <h1>Chỉnh sửa thiết bị</h1>
      <UpdateEquipmentForm equipmentId={equipmentId} />
    </main>
  );
}
