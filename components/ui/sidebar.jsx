"use client";

import * as React from "react";
import { cn } from "@/lib/utils";

const SidebarContext = React.createContext(null);

function useSidebar() {
  const context = React.useContext(SidebarContext);
  if (!context) {
    throw new Error("useSidebar must be used within a SidebarProvider.");
  }
  return context;
}

function SidebarProvider({ defaultCollapsed = false, children }) {
  const [collapsed, setCollapsed] = React.useState(defaultCollapsed);
  const toggle = React.useCallback(() => setCollapsed((value) => !value), []);
  const value = React.useMemo(
    () => ({ collapsed, toggle }),
    [collapsed, toggle]
  );

  return (
    <SidebarContext.Provider value={value}>{children}</SidebarContext.Provider>
  );
}

function Sidebar({ className, ...props }) {
  const { collapsed } = useSidebar();

  return (
    <aside
      data-slot="sidebar"
      data-state={collapsed ? "collapsed" : "expanded"}
      className={cn(
        "group/sidebar flex h-full w-(--admin-sidebar-width) shrink-0 flex-col overflow-hidden border-r border-gray-200 bg-white text-neutral-800 transition-[width] duration-200 ease-linear data-[state=collapsed]:w-(--admin-sidebar-width-collapsed)",
        className
      )}
      {...props}
    />
  );
}

function SidebarHeader({ className, ...props }) {
  return (
    <div
      data-slot="sidebar-header"
      className={cn("flex items-center gap-2 p-2", className)}
      {...props}
    />
  );
}

function SidebarContent({ className, ...props }) {
  return (
    <div
      data-slot="sidebar-content"
      className={cn(
        "flex min-h-0 flex-1 flex-col gap-0 overflow-x-hidden overflow-y-auto",
        className
      )}
      {...props}
    />
  );
}

function SidebarMenu({ className, ...props }) {
  return (
    <ul
      data-slot="sidebar-menu"
      className={cn("flex w-full min-w-0 flex-col divide-y border-b border-gray-200", className)}
      {...props}
    />
  );
}

function SidebarMenuItem({ className, ...props }) {
  return (
    <li
      data-slot="sidebar-menu-item"
      className={cn("relative", className)}
      {...props}
    />
  );
}

function SidebarMenuButton({
  as: Comp = "button",
  isActive = false,
  className,
  ...props
}) {
  return (
    <Comp
      data-slot="sidebar-menu-button"
      data-active={isActive || undefined}
      className={cn(
        "flex h-8 w-full items-center gap-2 overflow-hidden px-2 text-left text-sm whitespace-nowrap outline-hidden transition-colors hover:bg-black/5 hover:text-neutral-800 focus-visible:ring-2 focus-visible:ring-[#1570EF] data-active:bg-[#26499d] data-active:font-semibold data-active:text-white data-active:hover:bg-[#26499d] data-active:hover:text-white group-data-[state=collapsed]/sidebar:justify-center group-data-[state=collapsed]/sidebar:px-0 [&_svg]:size-4 [&_svg]:shrink-0",
        className
      )}
      {...props}
    />
  );
}

function SidebarMenuSub({ className, ...props }) {
  return (
    <ul
      data-slot="sidebar-menu-sub"
      className={cn(
        "py-1 pl-4 flex min-w-0 flex-col gap-1 bg-[#f8f9fa]",
        className
      )}
      {...props}
    />
  );
}

function SidebarMenuSubButton({
  as: Comp = "button",
  isActive = false,
  className,
  ...props
}) {
  return (
    <Comp
      data-slot="sidebar-menu-button"
      data-active={isActive || undefined}
      className={cn(
        "flex items-center gap-2 overflow-hidden w-auto h-7 mr-1 rounded  px-2 text-left text-sm whitespace-nowrap outline-hidden transition-colors hover:bg-black/5 hover:text-neutral-800 focus-visible:ring-2 focus-visible:ring-[#1570EF] group-data-[state=collapsed]/sidebar:justify-center group-data-[state=collapsed]/sidebar:px-0 data-active:bg-blue-100 data-active:font-semibold data-active:text-[#26499D] data-active:hover:bg-blue-100 data-active:hover:text-[#26499D] data-active:[&_svg]:text-[#26499D] [&_svg]:text-slate-300 [&_svg]:size-1.5! [&_svg]:shrink-0",
        className
      )}
      {...props}
    />
  );
}




export {
  SidebarProvider,
  Sidebar,
  SidebarHeader,
  SidebarContent,
  SidebarMenu,
  SidebarMenuItem,
  SidebarMenuButton,
  SidebarMenuSub,
  SidebarMenuSubButton,
  useSidebar,
};
