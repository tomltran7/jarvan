"use client";

import React, { createContext, useContext, ReactNode, useState } from "react";
import { Chat } from "@ai-sdk/react";
import { DefaultChatTransport } from "ai";
import { MyUiMessage } from "@/app/api/chat/route";

interface ChatContextValue {
  chat: Chat<MyUiMessage>;
  clearChat: () => void;
  setOpenedDocumentId: (id: string | null) => void;
  openedDocumentId: string | null;
  sidebarCollapsed: boolean;
  setSidebarCollapsed: (collapsed: boolean) => void;
}

const ChatContext = createContext<ChatContextValue | undefined>(undefined);

export const chatTransport = () => {
  return new DefaultChatTransport({
    api: "/api/chat",
  });
};

function createChat() {
  return new Chat<MyUiMessage>({
    transport: chatTransport(),
  });
}

export function ChatProvider({ children }: { readonly children: ReactNode }) {
  const [chat, setChat] = useState(() => createChat());
  const [openedDocumentId, setOpenedDocumentId] = useState<string | null>(null);
  const [sidebarCollapsed, setSidebarCollapsed] = useState<boolean>(false);

  const clearChat = () => {
    setChat(createChat());
  };

  const contextValue = React.useMemo(() => ({
    chat,
    clearChat,
    setOpenedDocumentId,
    openedDocumentId,
    sidebarCollapsed,
    setSidebarCollapsed,
  }), [chat, openedDocumentId, sidebarCollapsed]);

  return (
    <ChatContext.Provider value={contextValue}>
      {children}
    </ChatContext.Provider>
  );
}

export function useSharedChatContext() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useSharedChatContext must be used within a ChatProvider");
  }
  return context;
}
