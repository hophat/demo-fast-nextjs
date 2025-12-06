"use client";

import Link from "next/link";
import { useState, useTransition } from "react";

import type { Equipment } from "@/types/equipment";

interface EquipmentTableProps {
  initialEquipment: Equipment[];
  apiBaseUrl: string;
}

export function EquipmentTable({ initialEquipment, apiBaseUrl }: EquipmentTableProps) {
  const [equipment, setEquipment] = useState<Equipment[]>(initialEquipment);
  const [pendingId, setPendingId] = useState<number | null>(null);
  const [isPending, startTransition] = useTransition();
  const [error, setError] = useState<string | null>(null);

  const handleDelete = (id: number) => {
    setError(null);
    setPendingId(id);
    startTransition(async () => {
      try {
        const response = await fetch(`${apiBaseUrl}/equipment/${id}`, {
          method: "DELETE",
          headers: { "Content-Type": "application/json" },
        });

        if (!response.ok && response.status !== 204) {
          throw new Error(await response.text());
        }

        setEquipment((prev: Equipment[]) => prev.filter((item: Equipment) => item.id !== id));
      } catch (err: unknown) {
        console.error(err);
        setError("Xóa thiết bị thất bại. Vui lòng thử lại.");
      } finally {
        setPendingId(null);
      }
    });
  };

  return (
    <div className="table-card">
      {error ? <div className="error-message">{error}</div> : null}
      <table>
        <thead>
          <tr>
            <th>Tên thiết bị</th>
            <th>Mã</th>
            <th>Trạng thái</th>
            <th>Ngày tạo</th>
            <th>Hành động</th>
          </tr>
        </thead>
        <tbody>
          {equipment.map((item) => (
            <tr key={item.id}>
              <td>{item.name}</td>
              <td>{item.code}</td>
              <td>{item.status}</td>
              <td>{new Date(item.created_at).toLocaleString()}</td>
              <td>
                <div className="actions">
                  <Link
                    className="button button-secondary"
                    href={`/equipment/${item.id}/edit`}
                  >
                    Edit
                  </Link>
                  <button
                    type="button"
                    className="button button-danger"
                    onClick={() => handleDelete(item.id)}
                    disabled={isPending && pendingId === item.id}
                  >
                    {isPending && pendingId === item.id ? "Đang xóa..." : "Delete"}
                  </button>
                </div>
              </td>
            </tr>
          ))}
          {equipment.length === 0 ? (
            <tr>
              <td colSpan={5} style={{ textAlign: "center", padding: "1.5rem" }}>
                Chưa có thiết bị nào.
              </td>
            </tr>
          ) : null}
        </tbody>
      </table>
    </div>
  );
}
