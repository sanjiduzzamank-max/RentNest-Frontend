
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  ClipboardList,
  CreditCard,
  UserCircle,
  X,
  Home,
  type LucideIcon,
} from "lucide-react";

interface LandlordSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

type NavItem = {
  label: string;
  href: string;
  icon: LucideIcon;
};

const sidebarItems: NavItem[] = [
  {
    label: "Dashboard",
    href: "/landlord/dashboard",
    icon: LayoutDashboard,
  },
  {
    label: "Properties",
    href: "/landlord/properties",
    icon: Building2,
  },
  {
    label: "Requests",
    href: "/landlord/requests",
    icon: ClipboardList,
  },
  {
    label: "Payments",
    href: "/landlord/payments",
    icon: CreditCard,
  },
  {
    label: "Profile",
    href: "/landlord/profile",
    icon: UserCircle,
  },
];

const LandlordSidebar = ({ isOpen, onClose }: LandlordSidebarProps) => {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/landlord/dashboard") {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <>
      {isOpen && (
        <div
          className="fixed inset-0 z-40 bg-black/50 backdrop-blur-xs lg:hidden"
          onClick={onClose}
        />
      )}

      <aside
        className={`fixed inset-y-0 left-0 z-50 flex w-64 flex-col border-r bg-background transition-transform duration-300 ease-in-out lg:translate-x-0 ${
          isOpen ? "translate-x-0" : "-translate-x-full"
        }`}
      >
        <div className="flex items-center justify-between border-b px-4 py-4 lg:hidden">
          <span className="font-semibold">Navigation Menu</span>
          <button
            onClick={onClose}
            className="rounded-lg p-1.5 text-muted-foreground hover:bg-muted"
            aria-label="Close Sidebar"
          >
            <X className="h-5 w-5" />
          </button>
        </div>

        <div className="flex flex-1 flex-col overflow-y-auto px-4 py-6">
          <div className="mb-6">
            <Link
              href="/"
              onClick={onClose}
              className="flex items-center gap-3 rounded-lg border bg-muted/40 px-4 py-3 text-sm font-medium text-foreground transition-colors hover:bg-muted"
            >
              <Home className="h-5 w-5 text-primary" />
              <span>Go to Home</span>
            </Link>
          </div>

          <div className="mb-2 px-2 text-xs font-semibold uppercase tracking-wider text-muted-foreground">
            Management
          </div>

          <nav className="space-y-1.5">
            {sidebarItems.map((item) => {
              const Icon = item.icon;
              const active = isActive(item.href);

              return (
                <Link
                  key={item.href}
                  href={item.href}
                  onClick={onClose}
                  className={`flex items-center gap-3 rounded-lg px-4 py-3 text-sm font-medium transition-colors ${
                    active
                      ? "bg-primary text-primary-foreground"
                      : "text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  <Icon className="h-5 w-5" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>
      </aside>
    </>
  );
};

export default LandlordSidebar;