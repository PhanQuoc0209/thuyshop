"use client";

import React, { createContext, useContext, useState, useEffect } from "react";

export interface ChatMessage {
  id: string;
  sender: "user" | "admin";
  text?: string;
  productCard?: {
    id: number;
    name: string;
    price: number;
    image: string;
  };
  time: string;
}

interface ChatContextType {
  isOpen: boolean;
  setIsOpen: (open: boolean) => void;
  messages: ChatMessage[];
  unreadCount: number;
  sendMessage: (text: string) => void;
  openChatWithProduct: (product: { id: number; name: string; price: number; image: string }) => void;
  clearUnread: () => void;
}

const ChatContext = createContext<ChatContextType | undefined>(undefined);

const INITIAL_MESSAGES: ChatMessage[] = [
  {
    id: "welcome-1",
    sender: "admin",
    text: "Dạ Thúy Shop xin chào bạn! Cảm ơn bạn đã quan tâm đến bộ sưu tập túi xách cao cấp của shop. Bạn đang cần shop tư vấn mẫu nào hay cần hỗ trợ gì nhắn shop ngay nhé ạ! 🥰",
    time: "Vừa xong",
  },
];

export function ChatProvider({ children }: { children: React.ReactNode }) {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState<ChatMessage[]>(INITIAL_MESSAGES);
  const [unreadCount, setUnreadCount] = useState(1);

  // Mark unread as 0 when opened
  useEffect(() => {
    if (isOpen) {
      // eslint-disable-next-line react-hooks/set-state-in-effect
      setUnreadCount(0);
    }
  }, [isOpen]);

  const sendMessage = (text: string) => {
    if (!text.trim()) return;

    const userMsg: ChatMessage = {
      id: `user-${Date.now()}`,
      sender: "user",
      text: text.trim(),
      time: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, userMsg]);

    // Simulated instant reply from Thuy Shop admin
    setTimeout(() => {
      let replyText = "Dạ Thúy Shop đã nhận được tin nhắn của bạn ạ! Chuyên viên của shop đang kiểm tra kho và sẽ phản hồi chi tiết cho bạn ngay trong ít phút nhé. Bạn có thể để lại Số điện thoại nếu cần tư vấn gấp qua Zalo/Call ạ! ❤️";
      
      const lower = text.toLowerCase();
      if (lower.includes("giá") || lower.includes("nhiêu")) {
        replyText = "Dạ tất cả giá niêm yết trên web đều là giá chuẩn và đã được áp dụng chương trình ưu đãi đặc biệt của shop ạ! Bạn có muốn shop tư vấn thêm về chất liệu da và quà tặng đi kèm không ạ?";
      } else if (lower.includes("freeship") || lower.includes("vận chuyển") || lower.includes("ship")) {
        replyText = "Dạ Thúy Shop miễn phí vận chuyển toàn quốc cho đơn hàng từ 1.000.000đ ạ! Đơn hàng được đóng gói hộp quà cứng cáp và giao tận tay bạn sau 2-4 ngày làm việc nhé ạ.";
      } else if (lower.includes("đổi") || lower.includes("bảo hành")) {
        replyText = "Dạ Thúy Shop hỗ trợ bảo hành khóa kéo, phụ kiện đính đá 12 tháng và hỗ trợ đổi mẫu nếu có lỗi từ nhà sản xuất trong vòng 7 ngày ạ!";
      }

      const adminReply: ChatMessage = {
        id: `admin-${Date.now()}`,
        sender: "admin",
        text: replyText,
        time: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
      };

      setMessages((prev) => [...prev, adminReply]);
      if (!isOpen) {
        setUnreadCount((c) => c + 1);
      }
    }, 1000);
  };

  // Shopee-style: Open chat and send product inquiry card
  const openChatWithProduct = (product: { id: number; name: string; price: number; image: string }) => {
    setIsOpen(true);
    setUnreadCount(0);

    const cleanName = product.name.replace(/^(Túi|Mẫu)\s+\d+\s*[–-]\s*/i, "");

    const inquiryMsg: ChatMessage = {
      id: `inquiry-${Date.now()}`,
      sender: "user",
      productCard: {
        id: product.id,
        name: cleanName,
        price: product.price,
        image: product.image,
      },
      text: `Dạ shop ơi, em muốn tư vấn mẫu "${cleanName}" này ạ! Shop kiểm tra giúp em mẫu này còn hàng không nhé?`,
      time: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
    };

    setMessages((prev) => [...prev, inquiryMsg]);

    // Admin replies with product-specific details
    setTimeout(() => {
      const adminReply: ChatMessage = {
        id: `admin-inquiry-${Date.now()}`,
        sender: "admin",
        text: `Dạ chào bạn! Mẫu "${cleanName}" hiện đang CÒN HÀNG tại kho của Thúy Shop ạ! Mẫu này phom dáng cực kỳ sang trọng, phụ kiện mạ cao cấp không gỉ và tặng kèm dây đeo tiện lợi. Bạn có muốn đặt giữ hàng luôn hôm nay để kịp nhận ưu đãi không ạ? ✨`,
        time: new Date().toLocaleTimeString("vi-VN", { hour: "2-digit", minute: "2-digit" }),
      };
      setMessages((prev) => [...prev, adminReply]);
    }, 1200);
  };

  return (
    <ChatContext.Provider
      value={{
        isOpen,
        setIsOpen,
        messages,
        unreadCount,
        sendMessage,
        openChatWithProduct,
        clearUnread: () => setUnreadCount(0),
      }}
    >
      {children}
    </ChatContext.Provider>
  );
}

export function useChat() {
  const context = useContext(ChatContext);
  if (!context) {
    throw new Error("useChat must be used within a ChatProvider");
  }
  return context;
}
