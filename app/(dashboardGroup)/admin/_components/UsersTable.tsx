
"use client";

import { useState } from "react";
import {
  Ban,
  CheckCircle2,
  Loader2,
  Mail,
  Phone,
  Shield,
  User,
  UserCheck,
  UserX,
} from "lucide-react";

import {
  updateUserStatusAction,
  type AdminUser,
  type UserStatus,
} from "../_actions/adminActions";

type UsersTableProps = {
  users: AdminUser[];
};

export default function UsersTable({
  users,
}: UsersTableProps) {
  const [loadingUserId, setLoadingUserId] =
    useState<string | null>(null);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleStatusChange = async (
    user: AdminUser
  ) => {
    const isBanned = user.userStatus === "BANNED";
    const nextStatus: UserStatus = isBanned
      ? "ACTIVE"
      : "BANNED";
    const actionText = isBanned ? "unban" : "ban";

    const confirmed = window.confirm(
      `Are you sure you want to ${actionText} ${user.name}?`
    );

    if (!confirmed) return;

    setError("");
    setSuccess("");
    setLoadingUserId(user.id);

    try {
      const result =
        await updateUserStatusAction(
          user.id,
          nextStatus
        );

      if (!result.success) {
        setError(
          result.message ||
            "Failed to update user status."
        );
        return;
      }

      setSuccess(
        result.message ||
          "User status updated successfully."
      );

      window.location.reload();
    } catch (err) {
      setError(
        err instanceof Error
          ? err.message
          : "Something went wrong."
      );
    } finally {
      setLoadingUserId(null);
    }
  };

  if (users.length === 0) {
    return (
      <div className="rounded-2xl border bg-background p-10 text-center shadow-sm">
        <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-full bg-muted">
          <User className="h-6 w-6 text-muted-foreground" />
        </div>

        <h3 className="mt-4 text-lg font-semibold">
          No users found
        </h3>

        <p className="mt-1 text-sm text-muted-foreground">
          There are currently no registered users.
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {success && (
        <div className="flex items-center gap-2 rounded-xl border border-green-200 bg-green-50 px-4 py-3 text-sm text-green-700">
          <CheckCircle2 className="h-4 w-4 shrink-0" />
          <span>{success}</span>
        </div>
      )}

      {error && (
        <div className="flex items-center gap-2 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700">
          <UserX className="h-4 w-4 shrink-0" />
          <span>{error}</span>
        </div>
      )}

      <div className="overflow-hidden rounded-2xl border bg-background shadow-sm">
        <div className="hidden overflow-x-auto md:block">
          <table className="w-full">
            <thead>
              <tr className="border-b bg-muted/40">
                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  User
                </th>

                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Role
                </th>

                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Status
                </th>

                <th className="px-5 py-4 text-left text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Joined
                </th>

                <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                  Action
                </th>
              </tr>
            </thead>

            <tbody className="divide-y">
              {users.map((user) => {
                const isBanned =
                  user.userStatus === "BANNED";
                const isLoading =
                  loadingUserId === user.id;

                return (
                  <tr
                    key={user.id}
                    className="transition-colors hover:bg-muted/20"
                  >
                    <td className="px-5 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                          <User className="h-5 w-5 text-primary" />
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-semibold">
                            {user.name}
                          </p>

                          <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                            <Mail className="h-3 w-3" />
                            <span className="truncate">
                              {user.email}
                            </span>
                          </div>

                          {user.phone && (
                            <div className="mt-1 flex items-center gap-1.5 text-xs text-muted-foreground">
                              <Phone className="h-3 w-3" />
                              <span>{user.phone}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </td>

                    <td className="px-5 py-4">
                      <RoleBadge role={user.role} />
                    </td>

                    <td className="px-5 py-4">
                      <StatusBadge
                        status={user.userStatus}
                      />
                    </td>

                    <td className="px-5 py-4">
                      <span className="text-sm text-muted-foreground">
                        {formatDate(user.createdAt)}
                      </span>
                    </td>

                    <td className="px-5 py-4 text-right">
                      <button
                        type="button"
                        disabled={isLoading}
                        onClick={() =>
                          handleStatusChange(user)
                        }
                        className={`inline-flex items-center justify-center gap-2 rounded-lg px-3 py-2 text-xs font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                          isBanned
                            ? "border border-green-200 bg-green-50 text-green-700 hover:bg-green-100"
                            : "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                        }`}
                      >
                        {isLoading ? (
                          <Loader2 className="h-3.5 w-3.5 animate-spin" />
                        ) : isBanned ? (
                          <UserCheck className="h-3.5 w-3.5" />
                        ) : (
                          <Ban className="h-3.5 w-3.5" />
                        )}

                        {isLoading
                          ? "Updating..."
                          : isBanned
                          ? "Unban"
                          : "Ban"}
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="divide-y md:hidden">
          {users.map((user) => {
            const isBanned =
              user.userStatus === "BANNED";
            const isLoading =
              loadingUserId === user.id;

            return (
              <div key={user.id} className="p-4">
                <div className="flex items-start justify-between gap-3">
                  <div className="flex min-w-0 items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-primary/10">
                      <User className="h-5 w-5 text-primary" />
                    </div>

                    <div className="min-w-0">
                      <p className="truncate font-semibold">
                        {user.name}
                      </p>

                      <p className="truncate text-xs text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  <StatusBadge status={user.userStatus} />
                </div>

                <div className="mt-4 grid grid-cols-2 gap-3 rounded-xl bg-muted/30 p-3">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                      Role
                    </p>

                    <div className="mt-1">
                      <RoleBadge role={user.role} />
                    </div>
                  </div>

                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wide text-muted-foreground">
                      Joined
                    </p>

                    <p className="mt-1 text-sm font-medium">
                      {formatDate(user.createdAt)}
                    </p>
                  </div>
                </div>

                {user.phone && (
                  <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
                    <Phone className="h-3.5 w-3.5" />
                    <span>{user.phone}</span>
                  </div>
                )}

                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleStatusChange(user)}
                  className={`mt-4 flex w-full items-center justify-center gap-2 rounded-xl px-4 py-2.5 text-sm font-semibold transition-colors disabled:cursor-not-allowed disabled:opacity-50 ${
                    isBanned
                      ? "border border-green-200 bg-green-50 text-green-700 hover:bg-green-100"
                      : "border border-red-200 bg-red-50 text-red-700 hover:bg-red-100"
                  }`}
                >
                  {isLoading ? (
                    <Loader2 className="h-4 w-4 animate-spin" />
                  ) : isBanned ? (
                    <UserCheck className="h-4 w-4" />
                  ) : (
                    <Ban className="h-4 w-4" />
                  )}

                  {isLoading
                    ? "Updating..."
                    : isBanned
                    ? "Unban User"
                    : "Ban User"}
                </button>
              </div>
            );
          })}
        </div>
      </div>

      <div className="text-right text-xs text-muted-foreground">
        Total users:{" "}
        <span className="font-semibold text-foreground">
          {users.length}
        </span>
      </div>
    </div>
  );
}

function RoleBadge({ role }: { role: string }) {
  const roleConfig: Record<
    string,
    { label: string; className: string }
  > = {
    ADMIN: {
      label: "Admin",
      className:
        "border-purple-200 bg-purple-50 text-purple-700",
    },
    LANDLORD: {
      label: "Landlord",
      className:
        "border-blue-200 bg-blue-50 text-blue-700",
    },
    TENANT: {
      label: "Tenant",
      className:
        "border-orange-200 bg-orange-50 text-orange-700",
    },
  };

  const config = roleConfig[role] ?? {
    label: role,
    className: "border-gray-200 bg-gray-50 text-gray-700",
  };

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${config.className}`}
    >
      <Shield className="h-3 w-3" />
      {config.label}
    </span>
  );
}

function StatusBadge({ status }: { status: string }) {
  const isBanned = status === "BANNED";

  return (
    <span
      className={`inline-flex items-center gap-1.5 rounded-full border px-2.5 py-1 text-[11px] font-semibold ${
        isBanned
          ? "border-red-200 bg-red-50 text-red-700"
          : "border-green-200 bg-green-50 text-green-700"
      }`}
    >
      {isBanned ? (
        <UserX className="h-3 w-3" />
      ) : (
        <CheckCircle2 className="h-3 w-3" />
      )}
      {isBanned ? "Banned" : status}
    </span>
  );
}

function formatDate(date: string) {
  if (!date) return "—";

  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "short",
    day: "numeric",
  });
}