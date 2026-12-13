"use client";

import { useState } from "react";
import TenantSidebar from "./_components/TenantSidebar";
import { Menu } from "lucide-react";

export default function TenantLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const [sidebarOpen, setSidebarOpen] = useState(false);

  return (
    <div className="min-h-screen bg-muted/30">
      <div className="flex">
        <TenantSidebar
          isOpen={sidebarOpen}
          onClose={() => setSidebarOpen(false)}
        />

        <div className="flex flex-1 flex-col min-w-0">
          <header className="flex h-16 items-center border-b bg-background px-6 lg:hidden">
            <button
              type="button"
              onClick={() => setSidebarOpen(true)}
              className="rounded-lg p-2 hover:bg-muted"
              aria-label="Open sidebar"
            >
              <Menu className="h-6 w-6" />
            </button>
            <span className="ml-4 font-bold">Tenant Dashboard</span>
          </header>

          <main className="flex-1 p-4 sm:p-6 lg:p-8 md:pl-64">
            {children}
          </main>
        </div>
      </div>
    </div>
  );
}
