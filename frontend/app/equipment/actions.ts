"use server";

import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

import { createEquipment, updateEquipment } from "@/lib/api";
import type { EquipmentPayload } from "@/types/equipment";

export type FormState = {
  error?: string;
};

function toPayload(formData: FormData): EquipmentPayload {
  return {
    name: String(formData.get("name") ?? "").trim(),
    code: String(formData.get("code") ?? "").trim(),
    status: String(formData.get("status") ?? "").trim(),
  };
}

export async function createEquipmentAction(
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  const payload = toPayload(formData);
  console.log("Creating equipment with payload:", payload);
  
  // Validate payload
  if (!payload.name || !payload.code || !payload.status) {
    return { error: "Vui lòng điền đầy đủ thông tin." };
  }
  
  try {
    await createEquipment(payload);
    console.log("Equipment created successfully");
  } catch (error) {
    console.error("Error creating equipment:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return { error: `Không thể tạo thiết bị: ${errorMessage}` };
  }
  
  // Success - revalidate and redirect (these will throw but that's expected)
  revalidatePath("/equipment");
  redirect("/equipment");
}

export async function updateEquipmentAction(
  id: number,
  _state: FormState,
  formData: FormData,
): Promise<FormState> {
  const payload = toPayload(formData);
  
  try {
    await updateEquipment(id, payload);
    console.log("Equipment updated successfully");
  } catch (error) {
    console.error("Error updating equipment:", error);
    const errorMessage = error instanceof Error ? error.message : "Unknown error";
    return { error: `Không thể cập nhật thiết bị: ${errorMessage}` };
  }
  
  // Success - revalidate and redirect
  revalidatePath("/equipment");
  redirect("/equipment");
}
