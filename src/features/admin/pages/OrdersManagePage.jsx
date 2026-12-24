import React, { useEffect, useState, useMemo } from "react";
import { Eye, Trash2 } from "lucide-react";
import DataTable from "../components/DataTable";
import StatusBadge, { ORDER_STATUS_OPTIONS } from "../components/StatusBadge";
import ConfirmModal from "../components/ConfirmModal";
import OrderDetailModal from "./OrderDetailModal";
import {
  getOrders,
  updateOrderStatus,
  deleteOrder,
} from "../../../api/orders.api";
import { formatToman } from "../../../data/products";

export default function OrdersManagePage() {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [statusFilter, setStatusFilter] = useState("all");

  const [selectedOrder, setSelectedOrder] = useState(null);
  const [saving, setSaving] = useState(false);

  const [deletingOrder, setDeletingOrder] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    getOrders().then((data) => {
      setOrders(data);
      setLoading(false);
    });
  }, []);

  const filteredOrders = useMemo(() => {
    if (statusFilter === "all") return orders;
    return orders.filter((o) => o.status === statusFilter);
  }, [orders, statusFilter]);

  const handleUpdateStatus = async (id, status, trackingCode) => {
    setSaving(true);
    try {
      const updated = await updateOrderStatus(id, status, trackingCode);
      setOrders((prev) => prev.map((o) => (o.id === id ? updated : o)));
      setSelectedOrder(null);
    } finally {
      setSaving(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingOrder) return;
    setDeleting(true);
    try {
      await deleteOrder(deletingOrder.id);
      setOrders((prev) => prev.filter((o) => o.id !== deletingOrder.id));
      setDeletingOrder(null);
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      key: "id",
      header: "کد سفارش",
      render: (row) => (
        <span className="font-mono text-[11px] font-bold text-[#F6EBD3]">
          {row.id}
        </span>
      ),
    },
    {
      key: "customerName",
      header: "مشتری",
      render: (row) => (
        <div>
          <p className="font-semibold text-[#F6EBD3]">{row.customerName}</p>
          <p className="text-[11px] text-[#8C949C]">{row.phone}</p>
        </div>
      ),
    },
    {
      key: "city",
      header: "شهر",
      render: (row) => <span className="text-[#8C949C]">{row.city}</span>,
    },
    {
      key: "items",
      header: "تعداد قلم",
      render: (row) => (
        <span className="text-[#F6EBD3]">
          {(row.items?.length || 0).toLocaleString("fa-IR")} کالا
        </span>
      ),
    },
    {
      key: "totalNum",
      header: "مبلغ کل",
      render: (row) => (
        <span className="font-bold text-[#F6EBD3] whitespace-nowrap">
          {formatToman(row.totalNum)}
        </span>
      ),
    },
    {
      key: "date",
      header: "تاریخ",
      render: (row) => <span className="text-[#8C949C]">{row.date}</span>,
    },
    {
      key: "status",
      header: "وضعیت",
      render: (row) => <StatusBadge status={row.status} />,
    },
    {
      key: "actions",
      header: "عملیات",
      render: (row) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => setSelectedOrder(row)}
            className="inline-flex h-8 items-center gap-1 rounded-lg border border-[#2B343D] bg-[#161D25] px-2.5 text-[11px] font-semibold text-[#F6EBD3] transition hover:border-[#F25A2B]/50 hover:text-[#F25A2B]"
          >
            <Eye className="h-3.5 w-3.5" />
            <span>جزئیات</span>
          </button>
          <button
            type="button"
            onClick={() => setDeletingOrder(row)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2B343D] bg-[#161D25] text-rose-400 transition hover:border-rose-500/50 hover:bg-rose-500/10"
            title="حذف سفارش"
          >
            <Trash2 className="h-3.5 w-3.5" />
          </button>
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <DataTable
        columns={columns}
        rows={filteredOrders}
        loading={loading}
        searchPlaceholder="جستجو بر اساس کد سفارش، نام مشتری یا شهر..."
        searchFields={["id", "customerName", "phone", "city"]}
        filterSlot={
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="rounded-xl border border-[#2B343D] bg-[#141B22] px-3 py-2.5 text-xs text-[#F6EBD3] outline-none focus:border-[#F25A2B]/60"
          >
            <option value="all">همه وضعیت‌ها</option>
            {ORDER_STATUS_OPTIONS.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        }
      />

      <OrderDetailModal
        isOpen={Boolean(selectedOrder)}
        order={selectedOrder}
        saving={saving}
        onClose={() => setSelectedOrder(null)}
        onUpdateStatus={handleUpdateStatus}
      />

      <ConfirmModal
        isOpen={Boolean(deletingOrder)}
        title="حذف سفارش"
        description={`آیا از حذف سفارش «${deletingOrder?.id || ""}» مطمئن هستید؟`}
        confirmLabel="حذف سفارش"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingOrder(null)}
      />
    </div>
  );
}
