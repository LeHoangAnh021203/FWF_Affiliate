"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { getStoredSession, isAdmin } from "@/lib/auth";
import { Header, Footer } from "@/components/layout";
import { Toast } from "@/components/ui/Toast";
import { ConfirmDialog } from "@/components/ui/ConfirmDialog";
import type { PendingUser } from "@/types";
import { UserTier } from "@/types";

interface ToastState {
  isOpen: boolean;
  message: string;
  type: "success" | "error" | "info" | "warning";
}

interface ConfirmState {
  isOpen: boolean;
  title: string;
  message: string;
  type: "danger" | "warning" | "info";
  onConfirm: () => void;
}

export default function AdminPage() {
  const [users, setUsers] = useState<PendingUser[]>([]);
  const [loading, setLoading] = useState(true);
  const [filter, setFilter] = useState<
    "all" | "pending" | "approved" | "rejected" | "banned"
  >("all");
  const [selectedUser, setSelectedUser] = useState<PendingUser | null>(null);
  const [grantAdmin, setGrantAdmin] = useState(false);
  const [isAuthorized, setIsAuthorized] = useState(false);
  const [rejectModal, setRejectModal] = useState<{
    isOpen: boolean;
    user: PendingUser | null;
    reason: string;
  }>({ isOpen: false, user: null, reason: "" });
  const [toast, setToast] = useState<ToastState>({
    isOpen: false,
    message: "",
    type: "info",
  });
  const [confirm, setConfirm] = useState<ConfirmState>({
    isOpen: false,
    title: "",
    message: "",
    type: "warning",
    onConfirm: () => {},
  });
  const router = useRouter();

  const showToast = (
    message: string,
    type: "success" | "error" | "info" | "warning" = "info"
  ) => {
    setToast({ isOpen: true, message, type });
  };

  const showConfirm = (
    title: string,
    message: string,
    onConfirm: () => void,
    type: "danger" | "warning" | "info" = "warning"
  ) => {
    setConfirm({ isOpen: true, title, message, type, onConfirm });
  };

  const fetchUsers = async () => {
    try {
      setLoading(true);
      const status = filter === "all" ? null : filter;
      const url = status ? `/api/signup?status=${status}` : "/api/signup";

      console.log("[Admin] Fetching users from:", url, "Filter:", filter);

      const response = await fetch(url);
      const data = await response.json();

      console.log("[Admin] Response:", data);

      if (data.success) {
        console.log("[Admin] Users received:", data.data.length);
        setUsers(data.data);
      } else {
        console.error("[Admin] Failed to fetch users:", data.message);
        showToast(data.message || "Không thể tải danh sách tài khoản", "error");
      }
    } catch (error) {
      console.error("[Admin] Error fetching users:", error);
      showToast("Có lỗi xảy ra khi tải danh sách tài khoản", "error");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    // Check if user is admin
    const session = getStoredSession();
    if (!session || !isAdmin(session.user)) {
      router.push("/");
      return;
    }
    setIsAuthorized(true);
  }, [router]);

  useEffect(() => {
    if (selectedUser) {
      setGrantAdmin(Boolean(selectedUser.isAdmin));
    } else {
      setGrantAdmin(false);
    }
  }, [selectedUser]);

  useEffect(() => {
    if (isAuthorized) {
      fetchUsers();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [filter, isAuthorized]);

  const handleApprove = async (
    userId: string,
    tier: UserTier,
    makeAdmin = false
  ) => {
    try {
      const response = await fetch("/api/signup", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId,
          status: "approved",
          tier,
          isAdmin: makeAdmin,
        }),
      });

      const data = await response.json();

      if (data.success) {
        await fetchUsers();
        setSelectedUser(null);
        showToast("Phê duyệt thành công!", "success");
      } else {
        showToast(data.message || "Có lỗi xảy ra", "error");
      }
    } catch (error) {
      console.error("Error approving user:", error);
      showToast("Có lỗi xảy ra khi phê duyệt", "error");
    }
  };

  const openRejectModal = (user: PendingUser) => {
    setRejectModal({ isOpen: true, user, reason: user.rejectionReason || "" });
  };

  const closeRejectModal = () => {
    setRejectModal({ isOpen: false, user: null, reason: "" });
  };

  const submitReject = async () => {
    if (!rejectModal.user) return;
    const reason = rejectModal.reason.trim();
    if (!reason) {
      showToast("Vui lòng nhập lý do từ chối", "warning");
      return;
    }

    try {
      const response = await fetch("/api/signup", {
        method: "PATCH",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          userId: rejectModal.user.id,
          status: "rejected",
          rejectionReason: reason,
        }),
      });

      const data = await response.json();

      if (data.success) {
        await fetchUsers();
        closeRejectModal();
        showToast("Đã từ chối tài khoản", "success");
      } else {
        showToast(data.message || "Có lỗi xảy ra", "error");
      }
    } catch (error) {
      console.error("Error rejecting user:", error);
      showToast("Có lỗi xảy ra khi từ chối", "error");
    }
  };

  const handleBan = (userId: string) => {
    showConfirm(
      "Xác nhận cấm tài khoản",
      "Bạn có chắc chắn muốn cấm tài khoản này? Tài khoản sẽ không thể đăng nhập vào hệ thống.",
      async () => {
        try {
          const response = await fetch("/api/signup", {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              userId,
              status: "banned",
            }),
          });

          const data = await response.json();

          if (data.success) {
            await fetchUsers();
            setSelectedUser(null);
            showToast("Đã cấm tài khoản thành công", "success");
          } else {
            showToast(data.message || "Có lỗi xảy ra", "error");
          }
        } catch (error) {
          console.error("Error banning user:", error);
          showToast("Có lỗi xảy ra khi cấm tài khoản", "error");
        }
      },
      "danger"
    );
  };

  const handleUnban = (
    userId: string,
    currentTier?: UserTier,
    currentIsAdmin?: boolean
  ) => {
    showConfirm(
      "Xác nhận gỡ cấm",
      "Bạn có muốn gỡ cấm tài khoản này không? Tài khoản sẽ có thể đăng nhập lại vào hệ thống.",
      async () => {
        try {
          const response = await fetch("/api/signup", {
            method: "PATCH",
            headers: {
              "Content-Type": "application/json",
            },
            body: JSON.stringify({
              userId,
              status: "approved",
              tier: currentTier || "Đồng",
              isAdmin: currentIsAdmin ?? false,
            }),
          });

          const data = await response.json();

          if (data.success) {
            await fetchUsers();
            setSelectedUser(null);
            showToast("Đã gỡ cấm tài khoản thành công", "success");
          } else {
            showToast(data.message || "Có lỗi xảy ra", "error");
          }
        } catch (error) {
          console.error("Error unbanning user:", error);
          showToast("Có lỗi xảy ra khi gỡ cấm tài khoản", "error");
        }
      },
      "info"
    );
  };

  const handleDelete = (userId: string) => {
    showConfirm(
      "Xác nhận xóa tài khoản",
      "Bạn có chắc chắn muốn xóa tài khoản này khỏi hệ thống? Hành động này không thể hoàn tác.",
      async () => {
        try {
          const response = await fetch(`/api/signup?userId=${userId}`, {
            method: "DELETE",
          });

          const data = await response.json();

          if (data.success) {
            await fetchUsers();
            setSelectedUser(null);
            showToast("Đã xóa tài khoản thành công", "success");
          } else {
            showToast(data.message || "Có lỗi xảy ra", "error");
          }
        } catch (error) {
          console.error("Error deleting user:", error);
          showToast("Có lỗi xảy ra khi xóa tài khoản", "error");
        }
      },
      "danger"
    );
  };

  const getStatusBadge = (status: string) => {
    const styles = {
      pending: "bg-yellow-500/20 text-yellow-400 border-yellow-500/50",
      approved: "bg-green-500/20 text-green-400 border-green-500/50",
      rejected: "bg-red-500/20 text-red-400 border-red-500/50",
      banned: "bg-red-600/20 text-red-500 border-red-600/50",
    };

    const labels = {
      pending: "Chờ duyệt",
      approved: "Đã duyệt",
      rejected: "Đã từ chối",
      banned: "Đã cấm",
    };

    return (
      <span
        className={`rounded-full border px-3 py-1 text-xs font-medium ${
          styles[status as keyof typeof styles] || styles.pending
        }`}
      >
        {labels[status as keyof typeof labels] || status}
      </span>
    );
  };

  const getTierBadge = (tier?: UserTier) => {
    if (!tier) return null;

    const styles = {
      Đồng: "bg-amber-600/20 text-amber-400 border-amber-600/50",
      Bạc: "bg-slate-400/20 text-slate-300 border-slate-400/50",
      Vàng: "bg-yellow-400/20 text-yellow-300 border-yellow-400/50",
    };

    return (
      <span
        className={`rounded-full border px-3 py-1 text-xs font-medium ${
          styles[tier] || ""
        }`}
      >
        {tier}
      </span>
    );
  };

  if (!isAuthorized) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-black text-white">
        <div className="text-center">
          <p className="text-lg">Đang kiểm tra quyền truy cập...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen bg-black text-white">
      <Header />

      <div className="mx-auto max-w-7xl px-4 pt-32 pb-24 sm:px-6 lg:px-8">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-white">Quản lý tài khoản</h1>
          <p className="mt-2 text-gray-400">
            Phê duyệt và quản lý các tài khoản đăng ký mới
          </p>
        </div>

        {/* Filter buttons */}
        <div className="mb-6 flex gap-2">
          {(["all", "pending", "approved", "rejected", "banned"] as const).map(
            (status) => (
              <button
                key={status}
                onClick={() => setFilter(status)}
                className={`rounded-lg border px-4 py-2 text-sm font-medium transition ${
                  filter === status
                    ? "border-rose-500 bg-rose-500/20 text-rose-400"
                    : "border-white/20 bg-white/5 text-gray-300 hover:bg-white/10"
                }`}
              >
                {status === "all"
                  ? "Tất cả"
                  : status === "pending"
                  ? "Chờ duyệt"
                  : status === "approved"
                  ? "Đã duyệt"
                  : status === "rejected"
                  ? "Đã từ chối"
                  : "Đã cấm"}
              </button>
            )
          )}

          <p className="mt-2 text-xm text-gray-500">
           | Tổng số: {users.length}
          </p>
        </div>

        {loading ? (
          <div className="flex items-center justify-center py-12">
            <div className="text-gray-400">Đang tải...</div>
          </div>
        ) : users.length === 0 ? (
          <div className="rounded-lg border border-white/20 bg-white/5 p-8 text-center">
            <p className="text-gray-400">
              Không có tài khoản nào
              {filter === "pending" && " (chờ duyệt)"}
              {filter === "approved" && " (đã duyệt)"}
              {filter === "rejected" && " (đã từ chối)"}
              {filter === "banned" && " (đã cấm)"}
            </p>
            <p className="mt-2 text-xs text-gray-500">
              Filter hiện tại: {filter} | Tổng số: {users.length}
            </p>
          </div>
        ) : (
          <div className="space-y-4">
            {users.map((user) => (
              <div
                key={user.id}
                className="rounded-lg border border-white/20 bg-white/5 p-6 transition hover:bg-white/10"
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <div className="flex items-center gap-3">
                      <h3 className="text-lg font-semibold text-white">
                        {user.name}
                      </h3>
                      {getStatusBadge(user.status)}
                      {getTierBadge(user.tier)}
                      {user.isAdmin && (
                        <span className="rounded-full border border-blue-500/50 bg-blue-500/20 px-3 py-1 text-xs font-medium text-blue-300">
                          Admin
                        </span>
                      )}
                    </div>
                    <p className="mt-1 text-sm text-gray-400">{user.email}</p>
                    <p className="mt-1 text-xs text-gray-500">
                      Đăng ký:{" "}
                      {new Date(user.createdAt).toLocaleString("vi-VN")}
                    </p>

                    {user.socialMediaLinks &&
                      user.socialMediaLinks.length > 0 && (
                        <div className="mt-4">
                          <p className="mb-2 text-sm font-medium text-gray-300">
                            Social Media Links:
                          </p>
                          <div className="flex flex-wrap gap-2">
                            {user.socialMediaLinks.map((link, index) => (
                              <a
                                key={index}
                                href={link}
                                target="_blank"
                                rel="noopener noreferrer"
                                className="rounded border border-white/20 bg-white/5 px-3 py-1 text-xs text-rose-400 transition hover:bg-white/10 hover:text-rose-300"
                              >
                                {link}
                              </a>
                            ))}
                          </div>
                        </div>
                      )}
                  </div>

                  <div className="ml-4 flex flex-col gap-2">
                    {user.status === "pending" && (
                      <>
                        <button
                          onClick={() => setSelectedUser(user)}
                          className="rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-white transition hover:bg-white/10"
                        >
                          Phê duyệt
                        </button>
                        <button
                          onClick={() => openRejectModal(user)}
                          className="rounded-lg border border-red-500/50 bg-red-500/20 px-4 py-2 text-sm font-medium text-red-400 transition hover:bg-red-500/30"
                        >
                          Từ chối
                        </button>
                      </>
                    )}
                    {(user.status === "approved" ||
                      user.status === "rejected") && (
                      <button
                        onClick={() => handleBan(user.id)}
                        className="rounded-lg border border-orange-500/50 bg-orange-500/20 px-4 py-2 text-sm font-medium text-orange-400 transition hover:bg-orange-500/30"
                      >
                        Cấm
                      </button>
                    )}
                    {user.status === "banned" && (
                      <button
                        onClick={() =>
                          handleUnban(user.id, user.tier, user.isAdmin)
                        }
                        className="rounded-lg border border-green-500/50 bg-green-500/20 px-4 py-2 text-sm font-medium text-green-400 transition hover:bg-green-500/30"
                      >
                        Gỡ cấm
                      </button>
                    )}
                    <button
                      onClick={() => handleDelete(user.id)}
                      className="rounded-lg border border-red-600/50 bg-red-600/20 px-4 py-2 text-sm font-medium text-red-500 transition hover:bg-red-600/30"
                    >
                      Xóa
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Approval Modal */}
      {selectedUser && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div className="absolute inset-0 bg-black/50 backdrop-blur-sm" />
          <div className="relative w-full max-w-md space-y-6 rounded-2xl border border-white/20 bg-black/90 p-6 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white">
                Phê duyệt tài khoản
              </h2>
              <button
                onClick={() => setSelectedUser(null)}
                className="text-2xl text-gray-400 transition hover:text-white"
              >
                ✕
              </button>
            </div>

            <div>
              <p className="text-sm text-gray-400">Tên:</p>
              <p className="text-white">{selectedUser.name}</p>
            </div>

            <div>
              <p className="text-sm text-gray-400">Email:</p>
              <p className="text-white">{selectedUser.email}</p>
            </div>

            {selectedUser.socialMediaLinks &&
              selectedUser.socialMediaLinks.length > 0 && (
                <div>
                  <p className="mb-2 text-sm text-gray-400">
                    Social Media Links:
                  </p>
                  <div className="space-y-1">
                    {selectedUser.socialMediaLinks.map((link, index) => (
                      <a
                        key={index}
                        href={link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="block truncate text-sm text-rose-400 hover:text-rose-300"
                      >
                        {link}
                      </a>
                    ))}
                  </div>
                </div>
              )}

            <div>
              <p className="mb-3 text-sm font-medium text-gray-300">
                Chọn cấp bậc cho tài khoản:
              </p>
              <div className="mb-4 rounded-lg border border-white/20 bg-white/5 p-3">
                <label className="flex items-center gap-3 text-sm font-medium text-gray-200">
                  <input
                    type="checkbox"
                    checked={grantAdmin}
                    onChange={(event) => setGrantAdmin(event.target.checked)}
                    className="h-4 w-4 rounded border-white/30 bg-transparent text-rose-500 focus:ring-rose-500"
                  />
                  Cấp quyền Admin
                </label>
                <p className="mt-2 text-xs text-gray-500">
                  Chỉ nên cấp cho thành viên quản trị hệ thống.
                </p>
              </div>
              <div className="grid grid-cols-3 gap-3">
                {(["Đồng", "Bạc", "Vàng"] as UserTier[]).map((tier) => (
                  <button
                    key={tier}
                    onClick={() => {
                      handleApprove(selectedUser.id, tier, grantAdmin);
                    }}
                    className={`rounded-lg border px-4 py-3 text-sm font-medium transition ${
                      tier === "Đồng"
                        ? "border-amber-600/50 bg-amber-600/20 text-amber-400 hover:bg-amber-600/30"
                        : tier === "Bạc"
                        ? "border-slate-400/50 bg-slate-400/20 text-slate-300 hover:bg-slate-400/30"
                        : "border-yellow-400/50 bg-yellow-400/20 text-yellow-300 hover:bg-yellow-400/30"
                    }`}
                  >
                    {tier}
                  </button>
                ))}
              </div>
            </div>

            <button
              onClick={() => setSelectedUser(null)}
              className="w-full rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-gray-300 transition hover:bg-white/10"
            >
              Hủy
            </button>
          </div>
        </div>
      )}

      {rejectModal.isOpen && rejectModal.user && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
          <div
            className="absolute inset-0 bg-black/50 backdrop-blur-sm"
            onClick={closeRejectModal}
          />
          <div className="relative w-full max-w-md space-y-6 rounded-2xl border border-white/20 bg-black/90 p-6 backdrop-blur-md">
            <div className="flex items-center justify-between">
              <h2 className="text-xl font-semibold text-white">
                Từ chối tài khoản
              </h2>
              <button
                onClick={closeRejectModal}
                className="text-2xl text-gray-400 transition hover:text-white"
              >
                ✕
              </button>
            </div>
            <div>
              <p className="text-sm text-gray-400">Tên:</p>
              <p className="text-white">{rejectModal.user.name}</p>
            </div>
            <div>
              <p className="text-sm text-gray-400">Email:</p>
              <p className="text-white">{rejectModal.user.email}</p>
            </div>
            <div>
              <p className="text-sm font-medium text-gray-300">Lý do từ chối</p>
              <textarea
                value={rejectModal.reason}
                onChange={(event) =>
                  setRejectModal((prev) => ({
                    ...prev,
                    reason: event.target.value,
                  }))
                }
                className="mt-2 w-full rounded-lg border border-white/20 bg-white/5 px-3 py-2 text-sm text-white placeholder-gray-400 focus:border-rose-500 focus:outline-none focus:ring-2 focus:ring-rose-500/40"
                rows={4}
                placeholder="Nhập lý do từ chối chi tiết..."
              />
            </div>
            <div className="flex flex-col gap-3 sm:flex-row">
              <button
                onClick={submitReject}
                className="flex-1 rounded-lg bg-red-500 px-4 py-2 text-sm font-medium text-white transition hover:bg-red-600"
              >
                Xác nhận từ chối
              </button>
              <button
                onClick={closeRejectModal}
                className="flex-1 rounded-lg border border-white/20 bg-white/5 px-4 py-2 text-sm font-medium text-gray-300 transition hover:bg-white/10"
              >
                Hủy
              </button>
            </div>
          </div>
        </div>
      )}

      <Toast
        isOpen={toast.isOpen}
        message={toast.message}
        type={toast.type}
        onClose={() => setToast({ ...toast, isOpen: false })}
      />

      <ConfirmDialog
        isOpen={confirm.isOpen}
        title={confirm.title}
        message={confirm.message}
        type={confirm.type}
        confirmText="Xác nhận"
        cancelText="Hủy"
        onConfirm={() => {
          confirm.onConfirm();
          setConfirm({ ...confirm, isOpen: false });
        }}
        onCancel={() => setConfirm({ ...confirm, isOpen: false })}
      />

      <Footer />
    </div>
  );
}
