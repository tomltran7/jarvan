"use client";
import { Sidebar } from "@/components/chat/sidebar";
import { useSharedChatContext } from "@/components/chat-provider";
import React from "react";

interface Props {
  readonly children: React.ReactNode;
}

export default function LayoutWithSidebar({ children }: Props) {
  const { sidebarCollapsed, setSidebarCollapsed } = useSharedChatContext();
  return (
    <div className="flex min-h-screen">
      <Sidebar collapsed={sidebarCollapsed} setCollapsed={setSidebarCollapsed} />
      <main className="flex-1">{children}</main>
    </div>
  );
}
