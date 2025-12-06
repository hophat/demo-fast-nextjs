"use client";

import Link from "next/link";
import { useFormState, useFormStatus } from "react-dom";

import { EQUIPMENT_STATUSES } from "@/constants/equipment";

type FormState = {
  error?: string;
};

const INITIAL_STATE: FormState = {};

interface EquipmentFormProps {
  action: (state: FormState, formData: FormData) => Promise<FormState>;
  submitLabel: string;
  initialValues?: {
    name?: string;
    code?: string;
    status?: string;
  };
}

function SubmitButton({ label }: { label: string }) {
  const { pending } = useFormStatus();

  return (
    <button className="button button-primary" type="submit" disabled={pending}>
      {pending ? "Đang xử lý..." : label}
    </button>
  );
}

export function EquipmentForm({ action, submitLabel, initialValues }: EquipmentFormProps) {
  const [state, formAction] = useFormState(action, INITIAL_STATE);

  return (
    <form action={formAction}>
      {state?.error ? <div className="error-message">{state.error}</div> : null}

      <label>
        Tên thiết bị
        <input
          name="name"
          required
          placeholder="Nhập tên thiết bị"
          defaultValue={initialValues?.name ?? ""}
        />
      </label>

      <label>
        Mã thiết bị
        <input
          name="code"
          required
          placeholder="Nhập mã thiết bị"
          defaultValue={initialValues?.code ?? ""}
        />
      </label>

      <label>
        Trạng thái
        <select name="status" defaultValue={initialValues?.status ?? EQUIPMENT_STATUSES[0]}>
          {EQUIPMENT_STATUSES.map((status) => (
            <option key={status} value={status}>
              {status}
            </option>
          ))}
        </select>
      </label>

      <div className="actions">
        <SubmitButton label={submitLabel} />
        <Link href="/equipment" className="button button-secondary">
          Hủy
        </Link>
      </div>
    </form>
  );
}
