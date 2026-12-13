
"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  LayoutDashboard,
  Building2,
  ClipboardList,
  CreditCard,
  Menu,
  UserCircle,
} from "lucide-react";

interface LandlordNavbarProps {
  onOpenMobileSidebar: () => void;
}

const navItems = [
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
];

const LandlordNavbar = ({ onOpenMobileSidebar }: LandlordNavbarProps) => {
  const pathname = usePathname();

  const isActive = (href: string) => {
    if (href === "/landlord/dashboard") {
      return pathname === href;
    }
    return pathname.startsWith(href);
  };

  return (
    <header className="sticky top-0 z-45 w-full border-b bg-background/95 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link
          href="/landlord/dashboard"
          className="flex items-center gap-2"
        >
          <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <Building2 className="h-5 w-5" />
          </div>
          <div className="hidden sm:block">
            <p className="text-lg font-bold leading-none">RentNest</p>
            <p className="mt-1 text-xs text-muted-foreground">Landlord Portal</p>
          </div>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => {
            const Icon = item.icon;
            const active = isActive(item.href);

            return (
              <Link
                key={item.href}
                href={item.href}
                className={`flex items-center gap-2 rounded-lg px-4 py-2.5 text-sm font-medium transition-colors ${
                  active
                    ? "bg-primary text-primary-foreground"
                    : "text-muted-foreground hover:bg-muted hover:text-foreground"
                }`}
              >
                <Icon className="h-4 w-4" />
                {item.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden items-center gap-3 md:flex">
          <Link
            href="/landlord/profile"
            className={`flex items-center gap-2 rounded-lg border px-3 py-2 text-sm font-medium transition-colors ${
              pathname.startsWith("/landlord/profile")
                ? "bg-muted"
                : "hover:bg-muted"
            }`}
          >
            <UserCircle className="h-5 w-5" />
            <span>Profile</span>
          </Link>
        </div>

        <button
          type="button"
          onClick={onOpenMobileSidebar}
          className="rounded-lg border p-2 transition-colors hover:bg-muted md:hidden"
          aria-label="Toggle navigation"
        >
          <Menu className="h-5 w-5" />
        </button>
      </div>
    </header>
  );
};

export default LandlordNavbar;