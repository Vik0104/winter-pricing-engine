"use client";

import { usePathname } from "next/navigation";

import { UserButton } from "@/features/auth/components/user-button";

import { MobileSidebar } from "./mobile-sidebar";

const pathnameMap = {
  "tasks": {
    title: "My Tasks",
    description: "View all of your tasks here",
  },
  "projects": {
    title: "My Project",
    description: "View tasks of your project here"
  },
  "transportation": {
    title: "Transportation",
    description: "View transportation data here"
  },
  // Pricing & Promotions pages have their own headers - hide navbar header
  "pricing": null,
  "promotions": null,
  "alerts": null,
  "optimize": null,
  "problem": null,
  "incidents": null,
};

const defaultMap = {
  title: "Home",
  description: "Monitor all of your projects and tasks here",
};

export const Navbar = () => {
  const pathname = usePathname();
  const pathnameParts = pathname.split("/");
  const pathnameKey = pathnameParts[3] as keyof typeof pathnameMap;

  // Check if this route has its own header (null means hide navbar header)
  const headerConfig = pathnameKey in pathnameMap ? pathnameMap[pathnameKey] : defaultMap;
  const showHeader = headerConfig !== null;

  return (
    <nav className="pt-4 px-6 flex items-center justify-between">
      {showHeader && headerConfig ? (
        <div className="flex-col hidden lg:flex">
          <h1 className="text-2xl font-semibold">
            {headerConfig.title}
          </h1>
          <p className="text-muted-foreground">
            {headerConfig.description}
          </p>
        </div>
      ) : (
        <div className="hidden lg:block" />
      )}
      <MobileSidebar />
      <UserButton />
    </nav>
  );
};
