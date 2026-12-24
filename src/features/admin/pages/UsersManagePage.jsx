import React, { useEffect, useState, useMemo } from "react";
import { Shield, Ban, CheckCircle2, Trash2 } from "lucide-react";
import DataTable from "../components/DataTable";
import StatusBadge from "../components/StatusBadge";
import ConfirmModal from "../components/ConfirmModal";
import {
  getUsers,
  updateUserRole,
  toggleUserStatus,
  deleteUser,
} from "../../../api/users.api";
import { formatToman } from "../../../data/products";

export default function UsersManagePage() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [roleFilter, setRoleFilter] = useState("all");
  const [deletingUser, setDeletingUser] = useState(null);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    getUsers().then((data) => {
      setUsers(data);
      setLoading(false);
    });
  }, []);

  const filteredUsers = useMemo(() => {
    if (roleFilter === "all") return users;
    return users.filter((u) => u.role === roleFilter);
  }, [users, roleFilter]);

  const handleToggleRole = async (user) => {
    const nextRole = user.role === "admin" ? "user" : "admin";
    const updated = await updateUserRole(user.id, nextRole);
    setUsers((prev) => prev.map((u) => (u.id === user.id ? updated : u)));
  };

  const handleToggleStatus = async (user) => {
    const updated = await toggleUserStatus(user.id);
    setUsers((prev) => prev.map((u) => (u.id === user.id ? updated : u)));
  };

  const handleConfirmDelete = async () => {
    if (!deletingUser) return;
    setDeleting(true);
    try {
      await deleteUser(deletingUser.id);
      setUsers((prev) => prev.filter((u) => u.id !== deletingUser.id));
      setDeletingUser(null);
    } finally {
      setDeleting(false);
    }
  };

  const columns = [
    {
      key: "name",
      header: "کاربر",
      render: (row) => (
        <div className="flex items-center gap-3">
          <div className="flex h-9 w-9 items-center justify-center rounded-xl border border-[#2B343D] bg-[#161D25] text-xs font-extrabold text-[#F25A2B]">
            {(row.name || "ک").slice(0, 1)}
          </div>
          <div>
            <p className="font-bold text-[#F6EBD3]">{row.name}</p>
            <p className="text-[11px] text-[#8C949C]" dir="ltr">
              {row.email || "-"}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "phone",
      header: "شماره تماس",
      render: (row) => <span className="text-[#F6EBD3]">{row.phone}</span>,
    },
    {
      key: "role",
      header: "نقش",
      render: (row) => <StatusBadge status={row.role} />,
    },
    {
      key: "ordersCount",
      header: "سفارش‌ها",
      render: (row) => (
        <span className="text-[#F6EBD3]">
          {(row.ordersCount || 0).toLocaleString("fa-IR")} سفارش
        </span>
      ),
    },
    {
      key: "totalSpent",
      header: "مجموع خرید",
      render: (row) => (
        <span className="font-semibold text-[#F6EBD3] whitespace-nowrap">
          {formatToman(row.totalSpent || 0)}
        </span>
      ),
    },
    {
      key: "joinedAt",
      header: "عضویت",
      render: (row) => <span className="text-[#8C949C]">{row.joinedAt}</span>,
    },
    {
      key: "status",
      header: "وضعیت",
      render: (row) => <StatusBadge status={row.status || "active"} />,
    },
    {
      key: "actions",
      header: "عملیات",
      render: (row) => (
        <div className="flex items-center gap-1.5">
          <button
            type="button"
            onClick={() => handleToggleRole(row)}
            className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2B343D] bg-[#161D25] text-[#F25A2B] transition hover:border-[#F25A2B]/50 hover:bg-[#F25A2B]/10"
            title={row.role === "admin" ? "تبدیل به مشتری" : "ارتقا به ادمین"}
          >
            <Shield className="h-3.5 w-3.5" />
          </button>
          <button
            type="button"
            onClick={() => handleToggleStatus(row)}
            className={`inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2B343D] bg-[#161D25] transition ${
              row.status === "active"
                ? "text-amber-300 hover:border-amber-500/50 hover:bg-amber-500/10"
                : "text-emerald-400 hover:border-emerald-500/50 hover:bg-emerald-500/10"
            }`}
            title={row.status === "active" ? "مسدودسازی" : "فعال‌سازی"}
          >
            {row.status === "active" ? (
              <Ban className="h-3.5 w-3.5" />
            ) : (
              <CheckCircle2 className="h-3.5 w-3.5" />
            )}
          </button>
          {row.id !== "admin-1" && (
            <button
              type="button"
              onClick={() => setDeletingUser(row)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-lg border border-[#2B343D] bg-[#161D25] text-rose-400 transition hover:border-rose-500/50 hover:bg-rose-500/10"
              title="حذف کاربر"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
          )}
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-5">
      <DataTable
        columns={columns}
        rows={filteredUsers}
        loading={loading}
        searchPlaceholder="جستجو بر اساس نام، ایمیل یا شماره..."
        searchFields={["name", "email", "phone"]}
        filterSlot={
          <select
            value={roleFilter}
            onChange={(e) => setRoleFilter(e.target.value)}
            className="rounded-xl border border-[#2B343D] bg-[#141B22] px-3 py-2.5 text-xs text-[#F6EBD3] outline-none focus:border-[#F25A2B]/60"
          >
            <option value="all">همه نقش‌ها</option>
            <option value="admin">مدیران</option>
            <option value="user">مشتریان</option>
          </select>
        }
      />

      <ConfirmModal
        isOpen={Boolean(deletingUser)}
        title="حذف کاربر"
        description={`آیا از حذف کاربر «${deletingUser?.name || ""}» مطمئن هستید؟`}
        confirmLabel="حذف کاربر"
        loading={deleting}
        onConfirm={handleConfirmDelete}
        onCancel={() => setDeletingUser(null)}
      />
    </div>
  );
}
