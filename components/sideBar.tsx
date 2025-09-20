"use client";
import { cn } from "@/utils/lib";
import {  LayoutDashboard, Logs, UserRound } from "lucide-react";
import { useSession } from "next-auth/react";
import Link from "next/link";
import { usePathname } from "next/navigation";

const links = [
  {
    href: "/dashboard",
    name: "Dashboard",
    icon: <LayoutDashboard className="size-4 inset-0 shrink-0" />,
  },
  {
    href: "/kishore",
    name: "Kishore",
    icon: <Logs className="size-4 inset-0 shrink-0" />,
  },
];

export default function SideBar() {
  const { data: session } = useSession();
  const pathname = usePathname();
  if (!session) {
    return null;
  }
  return (
    <div className="w-full h-full sticky inset-0">
      <nav className="w-full h-full px-4 py-10 bg-sidebar text-sidebar-foreground border-x border-sidebar-border overflow-y-scroll">
        <Link href="/">Company Logo</Link>
        <div className="w-full mt-8 flex flex-col gap-1 font-light">
          {links.map(({ href, name, icon }, idx) => (
            <Link
              key={idx}
              href={href}
               data-active={pathname === href}
              className={cn(
                "px-3 py-1.5 rounded-md flex items-center gap-2",
                " ring-sidebar-ring",
                "active:bg-sidebar-accent",
                "active:text-sidebar-accent-foreground",
                "data-[active=true]:bg-sidebar-accent",
                "data-[active=true]:text-sidebar-accent-foreground",
                "data-[state=open]:hover:bg-sidebar-accent",
                "data-[state=open]:hover:text-sidebar-accent-foreground",
                "hover:bg-sidebar-accent",
                "hover:text-sidebar-accent-foreground data-[active=true]:bg-sidebar-accent"
              )}
            >
              {icon}
              <span>{name}</span>
            </Link>
          ))}
        </div>
        <div>
          <Link
            href="/profile"
            className={cn(
              "px-3 py-1.5 rounded-md flex items-center gap-2",
              "hover:bg-sidebar-accent"
            )}
          >
            {true ? (
              <div className="size-6 inset-0 shrink-0 rounded-md overflow-hidden">
                <img
                  src={session?.user?.image || ""}
                  className="w-full h-full object-cover"
                  alt="profile"
                />
              </div>
            ) : (
              <UserRound className="size-4 inset-0 shrink-0" />
            )}{" "}
            <span>Profile</span>{" "}
          </Link>
        </div>
      </nav>
    </div>
  );
}
