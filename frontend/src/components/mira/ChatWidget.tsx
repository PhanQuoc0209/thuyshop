"use client";

import React, { useState, useRef, useEffect } from "react";
import { useChat } from "@/context/ChatContext";
import { MessageSquare, X, Send, Phone, Sparkles, CheckCircle2, ShoppingBag } from "lucide-react";
import { formatVND } from "@/lib/api";

export default function ChatWidget() {
  const { isOpen, setIsOpen, messages, unreadCount, sendMessage } = useChat();
  const [inputText, setInputText] = useState("");
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    if (isOpen) {
      scrollToBottom();
    }
  }, [messages, isOpen]);

  const handleSend = (e: React.FormEvent) => {
    e.preventDefault();
    if (!inputText.trim()) return;
    sendMessage(inputText);
    setInputText("");
  };

  const quickPrompts = [
    "Túi này còn hàng không shop?",
    "Có được kiểm tra hàng trước khi nhận không?",
    "Tư vấn mẫu túi dạ hội đẹp",
  ];

  return (
    <>
      {/* Floating Chat Bubble Button */}
      <div className="fixed bottom-6 right-6 z-50 flex items-center gap-3">
        {!isOpen && (
          <div
            onClick={() => setIsOpen(true)}
            className="hidden sm:flex items-center gap-2 bg-white px-3.5 py-2 rounded-full shadow-lg border border-[#E8DFD5] text-xs font-semibold text-[#3D230D] cursor-pointer hover:bg-[#FAF7F2] transition animate-in fade-in slide-in-from-right-4"
          >
            <span className="relative flex h-2 w-2">
              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
              <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
            </span>
            <span>Chat tư vấn với Shop</span>
          </div>
        )}

        <button
          type="button"
          onClick={() => setIsOpen(!isOpen)}
          className="relative w-14 h-14 rounded-full bg-[#633917] hover:bg-[#502A0B] text-white shadow-2xl flex items-center justify-center transition-all duration-300 hover:scale-105 active:scale-95 cursor-pointer ring-4 ring-white"
          aria-label="Mở khung chat"
        >
          {isOpen ? (
            <X className="w-6 h-6" />
          ) : (
            <>
              <MessageSquare className="w-6 h-6" />
              {unreadCount > 0 && (
                <span className="absolute -top-1 -right-1 w-5 h-5 bg-[#BE185D] text-white rounded-full text-[11px] font-bold flex items-center justify-center border-2 border-white animate-bounce">
                  {unreadCount}
                </span>
              )}
            </>
          )}
        </button>
      </div>

      {/* Floating Chat Box Window */}
      {isOpen && (
        <div className="fixed bottom-24 right-4 sm:right-6 z-50 w-[92vw] sm:w-[380px] h-[520px] max-h-[80vh] bg-white rounded-3xl shadow-2xl border border-[#E8DFD5] flex flex-col overflow-hidden animate-in fade-in slide-in-from-bottom-6 duration-200">
          {/* Header */}
          <div className="bg-[#633917] p-4 text-white flex items-center justify-between shadow-md">
            <div className="flex items-center gap-3">
              <div className="relative w-10 h-10 rounded-full bg-white/10 border border-white/20 flex items-center justify-center overflow-hidden">
                <img
                  src="/images/logo.png"
                  alt="Thúy Shop Logo"
                  className="w-8 h-8 object-contain"
                />
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 rounded-full bg-emerald-400 ring-2 ring-[#633917]" />
              </div>
              <div>
                <h3 className="font-serif font-bold text-sm tracking-wide leading-tight">
                  Thúy Shop – Tư Vấn
                </h3>
                <p className="text-[11px] text-white/80 flex items-center gap-1 mt-0.5">
                  <span className="inline-block w-1.5 h-1.5 rounded-full bg-emerald-400" />
                  <span>Trực tuyến • Phản hồi ngay</span>
                </p>
              </div>
            </div>

            <div className="flex items-center gap-1">
              <a
                href="tel:0916634896"
                className="p-2 rounded-full hover:bg-white/10 text-white/90 hover:text-white transition"
                title="Gọi Hotline tư vấn"
              >
                <Phone className="w-4 h-4" />
              </a>
              <button
                type="button"
                onClick={() => setIsOpen(false)}
                className="p-2 rounded-full hover:bg-white/10 text-white/90 hover:text-white transition"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
          </div>

          {/* Messages Body */}
          <div className="flex-1 p-4 overflow-y-auto space-y-3.5 bg-[#FAF7F2]/60">
            {messages.map((msg) => {
              const isAdmin = msg.sender === "admin";
              return (
                <div
                  key={msg.id}
                  className={`flex flex-col ${isAdmin ? "items-start" : "items-end"} gap-1`}
                >
                  {/* Shopee-style Product Card Attached in Message */}
                  {msg.productCard && (
                    <div className="w-64 bg-white p-3 rounded-2xl border-2 border-[#633917]/20 shadow-md mb-1.5">
                      <div className="flex items-center gap-2.5">
                        <img
                          src={msg.productCard.image}
                          alt={msg.productCard.name}
                          className="w-14 h-14 object-contain rounded-xl bg-[#FAF7F2] border border-[#E8DFD5] flex-shrink-0"
                        />
                        <div className="flex-1 min-w-0">
                          <p className="text-xs font-bold text-[#3D230D] line-clamp-2 leading-tight">
                            {msg.productCard.name}
                          </p>
                          <p className="text-xs font-bold text-[#633917] mt-1">
                            {formatVND(msg.productCard.price)}
                          </p>
                        </div>
                      </div>
                      <div className="mt-2 pt-2 border-t border-[#F4EFEA] flex items-center justify-between text-[11px] text-[#8E5B32] font-semibold">
                        <span>Sản phẩm gửi tư vấn</span>
                        <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                      </div>
                    </div>
                  )}

                  {/* Text bubble */}
                  {msg.text && (
                    <div
                      className={`max-w-[82%] px-4 py-2.5 rounded-2xl text-xs leading-relaxed ${
                        isAdmin
                          ? "bg-white text-[#3D230D] border border-[#E8DFD5] shadow-xs rounded-tl-xs"
                          : "bg-[#633917] text-white shadow-xs rounded-tr-xs"
                      }`}
                    >
                      {msg.text}
                    </div>
                  )}

                  <span className="text-[10px] text-[#A89F91] px-1">{msg.time}</span>
                </div>
              );
            })}

            <div ref={messagesEndRef} />
          </div>

          {/* Quick Suggestions */}
          <div className="px-3 py-2 bg-white border-t border-[#F4EFEA] flex gap-1.5 overflow-x-auto">
            {quickPrompts.map((prompt) => (
              <button
                key={prompt}
                type="button"
                onClick={() => sendMessage(prompt)}
                className="flex-shrink-0 px-2.5 py-1 rounded-full bg-[#FAF7F2] hover:bg-[#EFE8DE] text-[11px] text-[#633917] border border-[#E8DFD5] font-medium transition cursor-pointer"
              >
                {prompt}
              </button>
            ))}
          </div>

          {/* Input Form */}
          <form
            onSubmit={handleSend}
            className="p-3 bg-white border-t border-[#E8DFD5] flex items-center gap-2"
          >
            <input
              type="text"
              placeholder="Nhập tin nhắn tư vấn..."
              value={inputText}
              onChange={(e) => setInputText(e.target.value)}
              className="flex-1 px-3.5 py-2.5 rounded-xl border border-[#E8DFD5] bg-[#FAF7F2] text-xs text-[#3D230D] focus:bg-white focus:outline-none focus:ring-1 focus:ring-[#633917]"
            />
            <button
              type="submit"
              disabled={!inputText.trim()}
              className="w-10 h-10 rounded-xl bg-[#633917] hover:bg-[#502A0B] disabled:opacity-40 text-white flex items-center justify-center transition shadow-xs cursor-pointer flex-shrink-0"
              aria-label="Gửi tin nhắn"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
        </div>
      )}
    </>
  );
}
