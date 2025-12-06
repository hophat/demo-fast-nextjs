import "server-only";

import { INTERNAL_API_BASE_URL } from "@/lib/config";
import type { Equipment, EquipmentPayload } from "@/types/equipment";

async function handleResponse<T>(response: Response): Promise<T> {
  if (!response.ok) {
    const message = await response.text();
    throw new Error(message || response.statusText);
  }
  return response.json() as Promise<T>;
}

export async function getEquipmentList(): Promise<Equipment[]> {
  const response = await fetch(`${INTERNAL_API_BASE_URL}/equipment/`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
  });
  return handleResponse<Equipment[]>(response);
}

export async function getEquipment(id: number): Promise<Equipment | null> {
  const response = await fetch(`${INTERNAL_API_BASE_URL}/equipment/${id}`, {
    method: "GET",
    headers: { "Content-Type": "application/json" },
    cache: "no-store",
  });

  if (response.status === 404) {
    return null;
  }

  return handleResponse<Equipment>(response);
}

export async function createEquipment(payload: EquipmentPayload): Promise<Equipment> {
  const response = await fetch(`${INTERNAL_API_BASE_URL}/equipment/`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse<Equipment>(response);
}

export async function updateEquipment(
  id: number,
  payload: EquipmentPayload,
): Promise<Equipment> {
  const response = await fetch(`${INTERNAL_API_BASE_URL}/equipment/${id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify(payload),
  });
  return handleResponse<Equipment>(response);
}

export async function deleteEquipment(id: number): Promise<void> {
  const response = await fetch(`${INTERNAL_API_BASE_URL}/equipment/${id}`, {
    method: "DELETE",
    headers: { "Content-Type": "application/json" },
  });

  if (!response.ok && response.status !== 204) {
    const message = await response.text();
    throw new Error(message || response.statusText);
  }
}
