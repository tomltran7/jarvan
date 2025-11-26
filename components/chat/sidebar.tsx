"use client";
import { ScrollArea } from "@/components/ui/scroll-area";
import { MenuIcon, PlusIcon } from "lucide-react";
import { Button } from "@/components/ui/button";

interface SidebarProps {
  readonly collapsed: boolean;
  readonly setCollapsed: (collapsed: boolean) => void;
}

export function Sidebar({ collapsed, setCollapsed }: SidebarProps) {
  return (
    <div
      className={`bg-[#202123] border-r border-[#3a3a3a] transition-all duration-300 ${
        collapsed ? "w-[60px]" : "w-[250px]"
      }`}
    >
      <div className="flex flex-col h-full">
        {/* Header */}
        <div className="p-4 border-b border-[#3a3a3a]">
          <div className="flex items-center justify-between gap-3">
            {!collapsed && (
              <span className="text-lg font-bold text-[#e5e5e5] tracking-wide">JARVAN</span>
            )}
            <Button
              variant="ghost"
              size="sm"
              onClick={() => setCollapsed(!collapsed)}
              className="text-[#e5e5e5] hover:bg-[#3a3a3a]"
            >
              <MenuIcon className="h-4 w-4" />
            </Button>
          </div>
        </div>

        {/* Sidebar Options */}
        {!collapsed && (
          <div className="flex flex-col gap-2 p-4">
            <Button variant="ghost" size="sm" className="text-[#e5e5e5] justify-start">
              <PlusIcon className="h-4 w-4 mr-2" />
              New Chat
            </Button>
            <Button variant="ghost" size="sm" className="text-[#e5e5e5] justify-start">
              <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><circle cx="11" cy="11" r="8" /><line x1="21" y1="21" x2="16.65" y2="16.65" /></svg>
              Search Chat
            </Button>
            <Button variant="ghost" size="sm" className="text-[#e5e5e5] justify-start">
              {/* You can replace with a library icon if desired */}
              <svg className="h-4 w-4 mr-2" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24"><rect x="3" y="4" width="18" height="16" rx="2" /><line x1="3" y1="8" x2="21" y2="8" /></svg>
              Library
            </Button>
            {/* Chats Section - not nested under Library */}
            <div className="mt-4">
              <div className="text-xs text-[#e5e5e5] font-semibold mb-1">Chats</div>
              <ScrollArea className="max-h-[200px]">
                <div className="space-y-1">
                  <div className="px-3 py-2 text-sm text-[#e5e5e5] bg-[#3a3a3a] rounded-md cursor-pointer">
                    Nature Poem
                  </div>
                  <div className="px-3 py-2 text-sm text-[#e5e5e5] hover:bg-[#3a3a3a] rounded-md cursor-pointer">
                    Previous Chat
                  </div>
                  <div className="px-3 py-2 text-sm text-[#e5e5e5] hover:bg-[#3a3a3a] rounded-md cursor-pointer">
                    Another Chat
                  </div>
                </div>
              </ScrollArea>
            </div>
          </div>
        )}

        {/* Settings */}
        <div className="p-4 border-t border-[#3a3a3a] mt-auto">
          {!collapsed && (
            <div className="text-sm text-[#e5e5e5] hover:bg-[#3a3a3a] px-3 py-2 rounded-md cursor-pointer">
              Settings
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
