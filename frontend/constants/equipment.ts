export const EQUIPMENT_STATUSES = [
  "available",
  "maintenance",
  "retired",
] as const;

export type EquipmentStatus = (typeof EQUIPMENT_STATUSES)[number];
