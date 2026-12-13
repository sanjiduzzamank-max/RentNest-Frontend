
"use client";

import Link from "next/link";
import { Bell, Menu, ShieldCheck } from "lucide-react";

interface AdminNavbarProps {
  onToggleSidebar?: () => void;
}

const AdminNavbar = ({ onToggleSidebar }: AdminNavbarProps) => {
  return (
    <header className="sticky top-0 z-30 border-b bg-background/95 backdrop-blur">
      <div className="flex h-16 items-center justify-between px-4 sm:px-6">
        
       
        <div className="flex items-center gap-3">
          <button
            type="button"
            onClick={onToggleSidebar}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border hover:bg-muted lg:hidden"
            aria-label="Toggle Sidebar"
          >
            <Menu className="h-5 w-5" />
          </button>

          <Link
            href="/admin/dashboard"
            className="flex items-center gap-2"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
              <ShieldCheck className="h-5 w-5" />
            </div>

            <div className="hidden sm:block">
              <p className="text-sm font-bold leading-none">
                RentEase
              </p>
              <p className="mt-1 text-xs text-muted-foreground">
                Admin Panel
              </p>
            </div>
          </Link>
        </div>

        
        <div className="flex items-center gap-2">
          <button
            type="button"
            className="relative flex h-10 w-10 items-center justify-center rounded-lg border transition-colors hover:bg-muted"
          >
            <Bell className="h-5 w-5" />
            <span className="absolute right-2 top-2 h-2 w-2 rounded-full bg-red-500" />
          </button>

          <Link
            href="/admin/profile"
            className="flex items-center gap-3 rounded-lg px-2 py-1.5 transition-colors hover:bg-muted"
          >
            <div className="flex h-9 w-9 items-center justify-center rounded-full bg-primary/10 text-sm font-semibold text-primary">
              A
            </div>

            <div className="hidden text-left sm:block">
              <p className="text-sm font-semibold">
                Admin
              </p>
              <p className="text-xs text-muted-foreground">
                Administrator
              </p>
            </div>
          </Link>
        </div>

      </div>
    </header>
  );
};

export default AdminNavbar;