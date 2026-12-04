"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  AppWindow,
  ChevronDown,
  LayoutDashboard,
  LayoutPanelTop,
  Megaphone,
  MessageSquare,
  PanelLeftClose,
  PanelLeftOpen,
  ShieldCheck,
} from "lucide-react";
import { cn } from "@/lib/utils";
import { adminMenu, SERVICE_NAME } from "@/lib/admin-menu";
import {
  Collapsible,
  CollapsibleContent,
} from "@/components/ui/collapsible";
import {
  Sidebar,
  SidebarContent,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarProvider,
  useSidebar,
} from "@/components/ui/sidebar";

const MENU_ICONS = {
  dashboard: LayoutDashboard,
  banner: Megaphone,
  popup: AppWindow,
  board: MessageSquare,
  playground: LayoutPanelTop,
};

function SidebarNav() {
  const pathname = usePathname();
  const { collapsed, toggle } = useSidebar();
  const [manual, setManual] = React.useState({ pathname: null, groups: {} });
  const manualGroups = manual.pathname === pathname ? manual.groups : {};

  // basePath를 고려한 경로 비교
  const getBasePath = () => {
    if (typeof window === 'undefined') return '';
    return window.location.pathname.split('/').length > 2 ? `/${window.location.pathname.split('/')[1]}` : '';
  };
  
  const basePath = getBasePath();

  const isActive = (href) => {
    // basePath가 있으면 현재 경로에서 basePath 제거 후 비교
    if (basePath && pathname.startsWith(basePath)) {
      return pathname.slice(basePath.length) === href || pathname === basePath + href;
    }
    return pathname === href;
  };
  
  const hasActiveChild = (item) => item.children?.some((child) => isActive(child.href)) ?? false;
  const isGroupOpen = (item) => manualGroups[item.title] ?? hasActiveChild(item);
  const setGroupOpen = (item, open) =>
    setManual((prev) => ({
      pathname,
      groups: {
        ...(prev.pathname === pathname ? prev.groups : {}),
        [item.title]: open,
      },
    }));

  const ToggleIcon = collapsed ? PanelLeftOpen : PanelLeftClose;

  return (
    <Sidebar>
      <SidebarHeader className="h-14 justify-between border-b group-data-[state=collapsed]/sidebar:justify-center">
        <div className="flex min-w-0 items-center gap-2 group-data-[state=collapsed]/sidebar:hidden">
          <span className="flex size-7 shrink-0 items-center justify-center rounded-md bg-[#26499D] text-white">
            <ShieldCheck className="size-4" />
          </span>
          <span className="truncate font-semibold">{SERVICE_NAME}</span>
        </div>
        <button
          type="button"
          onClick={toggle}
          aria-label={collapsed ? "사이드바 펼치기" : "사이드바 접기"}
          title={collapsed ? "사이드바 펼치기" : "사이드바 접기"}
          className="flex size-7 shrink-0 items-center justify-center rounded-md text-neutral-800 outline-hidden transition-colors hover:bg-neutral-400 hover:text-neutral-800 focus-visible:ring-2 focus-visible:ring-[#1570EF]"
        >
          <ToggleIcon className="size-4" />
        </button>
      </SidebarHeader>

      <SidebarContent>
        <nav aria-label="관리자 메뉴">
          <SidebarMenu>
            {adminMenu.map((item) => {
              const Icon = MENU_ICONS[item.icon];
              const label = (
                <span className="truncate group-data-[state=collapsed]/sidebar:hidden">
                  {item.title}
                </span>
              );

              if (!item.children) {
                const active = isActive(item.href);
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      as={Link}
                      href={item.href}
                      title={item.title}
                      isActive={active}
                      aria-current={active ? "page" : undefined}
                    >
                      <Icon />
                      {label}
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              }

              const active = isActive(item.href);
              const groupActive = active || hasActiveChild(item);

              if (collapsed) {
                return (
                  <SidebarMenuItem key={item.title}>
                    <SidebarMenuButton
                      as={Link}
                      href={item.href}
                      title={item.title}
                      aria-label={item.title}
                      isActive={groupActive}
                      className="min-w-0 flex-1"
                    >
                      <Icon />
                    </SidebarMenuButton>
                  </SidebarMenuItem>
                );
              }

              const open = isGroupOpen(item);

              return (
                <SidebarMenuItem key={item.title}>
                  <Collapsible open={open} onOpenChange={(nextOpen) => setGroupOpen(item, nextOpen)}>
                    <div className="flex items-center gap-1">
                      <SidebarMenuButton
                        as={Link}
                        href={item.href}
                        title={item.title}
                        isActive={groupActive}
                        aria-current={active ? "page" : undefined}
                        className="min-w-0 flex-1"
                      >
                        <Icon />
                        {label}
                      </SidebarMenuButton>
                    </div>
                    <CollapsibleContent>
                      <SidebarMenuSub>
                        {item.children.map((child) => {
                          const childActive = isActive(child.href);
                          return (
                            <SidebarMenuItem key={child.href}>
                              <SidebarMenuSubButton
                                as={Link}
                                href={child.href}
                                isActive={childActive}
                                aria-current={childActive ? "page" : undefined}
                              >
                                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor"><path d="M12 22C17.5228 22 22 17.5228 22 12C22 6.47715 17.5228 2 12 2C6.47715 2 2 6.47715 2 12C2 17.5228 6.47715 22 12 22Z"></path></svg>
                                {child.title}
                              </SidebarMenuSubButton>
                            </SidebarMenuItem>
                          );
                        })}
                      </SidebarMenuSub>
                    </CollapsibleContent>
                  </Collapsible>
                </SidebarMenuItem>
              );
            })}
          </SidebarMenu>
        </nav>
      </SidebarContent>
    </Sidebar>
  );
}

export function AppSidebar() {
  return (
    <SidebarProvider>
      <SidebarNav />
    </SidebarProvider>
  );
}
