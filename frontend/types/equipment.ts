export type Equipment = {
  id: number;
  name: string;
  code: string;
  status: string;
  created_at: string;
};

export type EquipmentPayload = {
  name: string;
  code: string;
  status: string;
};
