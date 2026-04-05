"use client";

import { Bell, Search, Command } from "lucide-react";
import { useAppStore } from "@/stores/useAppStore";
import { useNotificationStore } from "@/stores/useNotificationStore";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";

export function Topbar() {
  const { setCommandOpen, sidebarCollapsed } = useAppStore();
  const { unreadCount } = useNotificationStore();

  return (
    <header
      className="sticky top-0 z-30 flex h-14 items-center justify-between border-b border-border bg-background/80 backdrop-blur-xl px-6"
    >
      {/* Search */}
      <button
        onClick={() => setCommandOpen(true)}
        className="flex h-9 w-72 items-center gap-2 rounded-lg border border-border bg-card px-3 text-sm text-muted-foreground transition-colors hover:border-muted-foreground/30"
      >
        <Search className="h-3.5 w-3.5" />
        <span className="flex-1 text-left">Suchen...</span>
        <kbd className="flex h-5 items-center gap-0.5 rounded border border-border bg-muted px-1.5 text-[10px] font-mono text-muted-foreground">
          <Command className="h-2.5 w-2.5" />K
        </kbd>
      </button>

      {/* Right side */}
      <div className="flex items-center gap-3">
        {/* Notifications */}
        <button className="relative flex h-9 w-9 items-center justify-center rounded-lg text-muted-foreground transition-colors hover:bg-accent hover:text-foreground">
          <Bell className="h-4 w-4" />
          {unreadCount > 0 && (
            <span className="absolute -right-0.5 -top-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-red-500 text-[10px] font-bold text-white">
              {unreadCount > 9 ? "9+" : unreadCount}
            </span>
          )}
        </button>

        {/* User */}
        <div className="flex items-center gap-2.5">
          <Avatar className="h-8 w-8">
            <AvatarFallback className="bg-gradient-to-br from-[#c8a97e] to-[#a68b5b] text-xs font-semibold text-black">
              MU
            </AvatarFallback>
          </Avatar>
          <div className="hidden sm:block">
            <div className="text-sm font-medium leading-none">Max User</div>
            <div className="mt-0.5 text-xs text-muted-foreground">Demo GmbH</div>
          </div>
        </div>
      </div>
    </header>
  );
}
