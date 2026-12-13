
"use client";

import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  Building2,
  CheckCircle2,
  Clock3,
  Home,
  Loader2,
  ShieldAlert,
  Users,
  UserCheck,
  UserRound,
  XCircle,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";

import {
  getAllUsersAction,
  getAllAdminPropertiesAction,
  getAllAdminRentalRequestsAction,
  type AdminUser,
  type AdminProperty,
  type AdminRentalRequest,
} from "../_actions/adminActions";

type StatCardProps = {
  title: string;
  value: number;
  description: string;
  icon: React.ReactNode;
};

function StatCard({ title, value, description, icon }: StatCardProps) {
  return (
    <div className="group rounded-2xl border bg-background p-4 sm:p-5 shadow-sm transition-all hover:shadow-md">
      <div className="flex items-start justify-between gap-2">
        <div className="min-w-0">
          <p className="truncate text-xs sm:text-sm font-medium text-muted-foreground">
            {title}
          </p>
          <h3 className="mt-1 sm:mt-2 text-2xl sm:text-3xl font-bold tracking-tight">
            {value}
          </h3>
          <p className="mt-1 truncate text-xs text-muted-foreground">
            {description}
          </p>
        </div>
        <div className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-primary/10 text-primary">
          {icon}
        </div>
      </div>
    </div>
  );
}

function StatusBadge({ status }: { status?: string }) {
  const normalized = status?.toUpperCase();

  if (normalized === "APPROVED" || normalized === "ACTIVE") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-green-200 bg-green-50 px-2 py-0.5 text-[10px] sm:text-xs font-semibold text-green-700">
        <CheckCircle2 className="h-3 w-3" />
        {status}
      </span>
    );
  }

  if (normalized === "REJECTED" || normalized === "BANNED") {
    return (
      <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-red-200 bg-red-50 px-2 py-0.5 text-[10px] sm:text-xs font-semibold text-red-700">
        <XCircle className="h-3 w-3" />
        {status}
      </span>
    );
  }

  return (
    <span className="inline-flex shrink-0 items-center gap-1 rounded-full border border-yellow-200 bg-yellow-50 px-2 py-0.5 text-[10px] sm:text-xs font-semibold text-yellow-700">
      <Clock3 className="h-3 w-3" />
      {status || "PENDING"}
    </span>
  );
}

export default function AdminDashboard() {
  const [users, setUsers] = useState<AdminUser[]>([]);
  const [properties, setProperties] = useState<AdminProperty[]>([]);
  const [rentals, setRentals] = useState<AdminRentalRequest[]>([]);

  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const loadDashboard = async () => {
      setLoading(true);
      setError("");

      try {
        const [usersResult, propertiesResult, rentalsResult] =
          await Promise.all([
            getAllUsersAction(),
            getAllAdminPropertiesAction({ page: "1", limit: "100" }),
            getAllAdminRentalRequestsAction(),
          ]);

        if (usersResult.success) setUsers(usersResult.data ?? []);
        if (propertiesResult.success) setProperties(propertiesResult.data ?? []);
        if (rentalsResult.success) setRentals(rentalsResult.data ?? []);

        const failedMessages = [
          !usersResult.success ? usersResult.message : "",
          !propertiesResult.success ? propertiesResult.message : "",
          !rentalsResult.success ? rentalsResult.message : "",
        ].filter(Boolean);

        if (failedMessages.length > 0) setError(failedMessages.join(" "));
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Failed to load admin dashboard."
        );
      } finally {
        setLoading(false);
      }
    };

    loadDashboard();
  }, []);

  const statistics = useMemo(() => {
    const landlords = users.filter(
      (u) => u.role?.toUpperCase() === "LANDLORD"
    ).length;
    const tenants = users.filter(
      (u) => u.role?.toUpperCase() === "TENANT"
    ).length;
    const admins = users.filter((u) => u.role?.toUpperCase() === "ADMIN").length;
    const activeUsers = users.filter(
      (u) => u.userStatus?.toUpperCase() === "ACTIVE"
    ).length;
    const bannedUsers = users.filter(
      (u) => u.userStatus?.toUpperCase() === "BANNED"
    ).length;

    const availableProperties = properties.filter(
      (p) => p.status?.toUpperCase() === "AVAILABLE"
    ).length;
    const rentedProperties = properties.filter(
      (p) => p.status?.toUpperCase() === "RENTED"
    ).length;

    const pendingRentals = rentals.filter(
      (r) => r.status?.toUpperCase() === "PENDING"
    ).length;
    const approvedRentals = rentals.filter(
      (r) => r.status?.toUpperCase() === "APPROVED"
    ).length;
    const rejectedRentals = rentals.filter(
      (r) => r.status?.toUpperCase() === "REJECTED"
    ).length;

    return {
      landlords,
      tenants,
      admins,
      activeUsers,
      bannedUsers,
      availableProperties,
      rentedProperties,
      pendingRentals,
      approvedRentals,
      rejectedRentals,
    };
  }, [users, properties, rentals]);

  const recentUsers = users.slice(0, 5);
  const recentRentals = rentals.slice(0, 5);

  if (loading) {
    return (
      <div className="flex min-h-[50vh] w-full items-center justify-center p-4">
        <div className="flex flex-col items-center gap-3">
          <Loader2 className="h-8 w-8 animate-spin text-primary" />
          <p className="text-sm text-muted-foreground">Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full space-y-6 sm:space-y-8 overflow-hidden">
      {}
      <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <div className="mb-1 flex items-center gap-2 text-xs font-semibold text-primary">
            <ShieldAlert className="h-3.5 w-3.5" />
            Admin Panel
          </div>
          <h1 className="text-xl sm:text-2xl md:text-3xl font-bold tracking-tight">
            Dashboard Overview
          </h1>
          <p className="mt-1 text-xs sm:text-sm text-muted-foreground">
            Monitor users, properties, and rental requests.
          </p>
        </div>

        <div className="flex self-start sm:self-auto items-center gap-2 rounded-xl border bg-background px-3 py-2 text-xs sm:text-sm shadow-sm">
          <TrendingUp className="h-4 w-4 text-primary" />
          <span className="font-medium">Platform Overview</span>
        </div>
      </div>

      {error && (
        <div className="rounded-xl border border-red-200 bg-red-50 p-3 sm:p-4 text-xs sm:text-sm text-red-700">
          {error}
        </div>
      )}

      {}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatCard
          title="Total Users"
          value={users.length}
          description={`${statistics.activeUsers} active`}
          icon={<Users className="h-5 w-5" />}
        />
        <StatCard
          title="Landlords"
          value={statistics.landlords}
          description="Property owners"
          icon={<UserCheck className="h-5 w-5" />}
        />
        <StatCard
          title="Tenants"
          value={statistics.tenants}
          description="Registered tenants"
          icon={<UserRound className="h-5 w-5" />}
        />
        <StatCard
          title="Properties"
          value={properties.length}
          description={`${statistics.availableProperties} available`}
          icon={<Building2 className="h-5 w-5" />}
        />
      </div>

      {}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3 sm:gap-4">
        <StatCard
          title="Available Properties"
          value={statistics.availableProperties}
          description="Ready to rent"
          icon={<Home className="h-5 w-5" />}
        />
        <StatCard
          title="Rented Properties"
          value={statistics.rentedProperties}
          description="Occupied"
          icon={<Building2 className="h-5 w-5" />}
        />
        <StatCard
          title="Pending Requests"
          value={statistics.pendingRentals}
          description="Awaiting action"
          icon={<Clock3 className="h-5 w-5" />}
        />
        <StatCard
          title="Approved Requests"
          value={statistics.approvedRentals}
          description={`${statistics.rejectedRentals} rejected`}
          icon={<CheckCircle2 className="h-5 w-5" />}
        />
      </div>

      {}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-4 sm:gap-6">
        {}
        <div className="rounded-2xl border bg-background p-4 sm:p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm sm:text-base font-semibold">
                User Overview
              </h2>
              <p className="text-xs text-muted-foreground">
                User distribution
              </p>
            </div>
            <Users className="h-5 w-5 text-primary" />
          </div>

          <div className="mt-5 space-y-4">
            <div>
              <div className="mb-1 flex items-center justify-between text-xs sm:text-sm">
                <span className="text-muted-foreground">Landlords</span>
                <span className="font-semibold">{statistics.landlords}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-primary"
                  style={{
                    width: `${
                      users.length
                        ? (statistics.landlords / users.length) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-xs sm:text-sm">
                <span className="text-muted-foreground">Tenants</span>
                <span className="font-semibold">{statistics.tenants}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-primary"
                  style={{
                    width: `${
                      users.length
                        ? (statistics.tenants / users.length) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>

            <div>
              <div className="mb-1 flex items-center justify-between text-xs sm:text-sm">
                <span className="text-muted-foreground">Admins</span>
                <span className="font-semibold">{statistics.admins}</span>
              </div>
              <div className="h-2 w-full overflow-hidden rounded-full bg-muted">
                <div
                  className="h-full bg-primary"
                  style={{
                    width: `${
                      users.length
                        ? (statistics.admins / users.length) * 100
                        : 0
                    }%`,
                  }}
                />
              </div>
            </div>
          </div>
        </div>

        {}
        <div className="rounded-2xl border bg-background p-4 sm:p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm sm:text-base font-semibold">
                Property Overview
              </h2>
              <p className="text-xs text-muted-foreground">
                Current property status
              </p>
            </div>
            <Building2 className="h-5 w-5 text-primary" />
          </div>

          <div className="mt-5 space-y-3">
            <div className="flex items-center justify-between rounded-xl border bg-muted/20 p-3">
              <div className="flex items-center gap-2.5">
                <CheckCircle2 className="h-4 w-4 text-green-600" />
                <span className="text-xs sm:text-sm font-medium">Available</span>
              </div>
              <span className="text-base sm:text-lg font-bold">
                {statistics.availableProperties}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl border bg-muted/20 p-3">
              <div className="flex items-center gap-2.5">
                <Home className="h-4 w-4 text-blue-600" />
                <span className="text-xs sm:text-sm font-medium">Rented</span>
              </div>
              <span className="text-base sm:text-lg font-bold">
                {statistics.rentedProperties}
              </span>
            </div>

            <div className="flex items-center justify-between rounded-xl border bg-muted/20 p-3">
              <div className="flex items-center gap-2.5">
                <Clock3 className="h-4 w-4 text-yellow-600" />
                <span className="text-xs sm:text-sm font-medium">
                  Total Requests
                </span>
              </div>
              <span className="text-base sm:text-lg font-bold">
                {rentals.length}
              </span>
            </div>
          </div>
        </div>

        {}
        <div className="rounded-2xl border bg-background p-4 sm:p-5 shadow-sm">
          <div className="flex items-center justify-between">
            <div>
              <h2 className="text-sm sm:text-base font-semibold">
                Rental Requests
              </h2>
              <p className="text-xs text-muted-foreground">Request status</p>
            </div>
            <Clock3 className="h-5 w-5 text-primary" />
          </div>

          <div className="mt-5 grid grid-cols-3 gap-2">
            <div className="rounded-xl border bg-yellow-50/50 p-2.5 text-center">
              <Clock3 className="mx-auto h-4 w-4 text-yellow-600" />
              <p className="mt-1 text-base sm:text-lg font-bold">
                {statistics.pendingRentals}
              </p>
              <p className="text-[10px] sm:text-xs text-muted-foreground">
                Pending
              </p>
            </div>

            <div className="rounded-xl border bg-green-50/50 p-2.5 text-center">
              <CheckCircle2 className="mx-auto h-4 w-4 text-green-600" />
              <p className="mt-1 text-base sm:text-lg font-bold">
                {statistics.approvedRentals}
              </p>
              <p className="text-[10px] sm:text-xs text-muted-foreground">
                Approved
              </p>
            </div>

            <div className="rounded-xl border bg-red-50/50 p-2.5 text-center">
              <XCircle className="mx-auto h-4 w-4 text-red-600" />
              <p className="mt-1 text-base sm:text-lg font-bold">
                {statistics.rejectedRentals}
              </p>
              <p className="text-[10px] sm:text-xs text-muted-foreground">
                Rejected
              </p>
            </div>
          </div>
        </div>
      </div>

      {}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 sm:gap-6">
        {}
        <div className="overflow-hidden rounded-2xl border bg-background shadow-sm">
          <div className="flex items-center justify-between border-b p-4">
            <div>
              <h2 className="text-sm sm:text-base font-semibold">
                Recent Users
              </h2>
              <p className="text-xs text-muted-foreground">Latest registered</p>
            </div>
            <Link
              href="/admin/users"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              View all <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="divide-y">
            {recentUsers.length === 0 ? (
              <div className="p-6 text-center text-xs sm:text-sm text-muted-foreground">
                No users found.
              </div>
            ) : (
              recentUsers.map((user) => (
                <div
                  key={user.id}
                  className="flex items-center justify-between gap-3 p-3 sm:p-4 hover:bg-muted/30"
                >
                  <div className="flex min-w-0 items-center gap-2.5">
                    <div className="flex h-8 w-8 sm:h-9 sm:w-9 shrink-0 items-center justify-center rounded-full bg-primary/10 text-xs sm:text-sm font-bold text-primary">
                      {user.name?.charAt(0)?.toUpperCase() || "U"}
                    </div>
                    <div className="min-w-0">
                      <p className="truncate text-xs sm:text-sm font-semibold">
                        {user.name}
                      </p>
                      <p className="truncate text-[10px] sm:text-xs text-muted-foreground">
                        {user.email}
                      </p>
                    </div>
                  </div>

                  <div className="flex shrink-0 items-center gap-2">
                    <span className="hidden sm:inline-block text-xs font-medium text-muted-foreground">
                      {user.role}
                    </span>
                    <StatusBadge status={user.userStatus} />
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {}
        <div className="overflow-hidden rounded-2xl border bg-background shadow-sm">
          <div className="flex items-center justify-between border-b p-4">
            <div>
              <h2 className="text-sm sm:text-base font-semibold">
                Recent Rental Requests
              </h2>
              <p className="text-xs text-muted-foreground">Latest activity</p>
            </div>
            <Link
              href="/admin/rental-requests"
              className="inline-flex items-center gap-1 text-xs font-semibold text-primary hover:underline"
            >
              View all <ArrowUpRight className="h-3 w-3" />
            </Link>
          </div>

          <div className="divide-y">
            {recentRentals.length === 0 ? (
              <div className="p-6 text-center text-xs sm:text-sm text-muted-foreground">
                No rental requests found.
              </div>
            ) : (
              recentRentals.map((rental) => (
                <div
                  key={rental.id}
                  className="flex items-center justify-between gap-3 p-3 sm:p-4 hover:bg-muted/30"
                >
                  <div className="min-w-0">
                    <p className="truncate text-xs sm:text-sm font-semibold">
                      {rental.tenant?.name || "Unknown Tenant"}
                    </p>
                    <p className="truncate text-[10px] sm:text-xs text-muted-foreground">
                      {rental.property?.title || "Unknown Property"}
                    </p>
                  </div>
                  <StatusBadge status={rental.status} />
                </div>
              ))
            )}
          </div>
        </div>
      </div>

      {}
      <div className="grid grid-cols-2 sm:grid-cols-2 lg:grid-cols-4 gap-3">
        <div className="rounded-xl border bg-background p-3 sm:p-4">
          <div className="flex items-center gap-2.5">
            <Users className="h-4 w-4 text-primary shrink-0" />
            <div className="min-w-0">
              <p className="truncate text-[10px] sm:text-xs text-muted-foreground">
                Total Users
              </p>
              <p className="text-sm sm:text-base font-bold">{users.length}</p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-background p-3 sm:p-4">
          <div className="flex items-center gap-2.5">
            <ShieldAlert className="h-4 w-4 text-red-500 shrink-0" />
            <div className="min-w-0">
              <p className="truncate text-[10px] sm:text-xs text-muted-foreground">
                Banned Users
              </p>
              <p className="text-sm sm:text-base font-bold">
                {statistics.bannedUsers}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-background p-3 sm:p-4">
          <div className="flex items-center gap-2.5">
            <Building2 className="h-4 w-4 text-primary shrink-0" />
            <div className="min-w-0">
              <p className="truncate text-[10px] sm:text-xs text-muted-foreground">
                Properties
              </p>
              <p className="text-sm sm:text-base font-bold">
                {properties.length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-xl border bg-background p-3 sm:p-4">
          <div className="flex items-center gap-2.5">
            <Clock3 className="h-4 w-4 text-yellow-600 shrink-0" />
            <div className="min-w-0">
              <p className="truncate text-[10px] sm:text-xs text-muted-foreground">
                Pending Requests
              </p>
              <p className="text-sm sm:text-base font-bold">
                {statistics.pendingRentals}
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
