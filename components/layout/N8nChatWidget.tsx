"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import {
  X, Send, MessageSquare, Bot, Loader2, AlertCircle, ChevronDown,
} from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Types ───────────────────────────────────────────────────────────────────
type Role = "user" | "assistant" | "error";

interface Message {
  id: string;
  role: Role;
  text: string;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
const uid = () => Math.random().toString(36).slice(2) + Date.now().toString(36);

function getOrCreateSessionId(): string {
  if (typeof window === "undefined") return uid();
  const KEY = "msd_chat_sid";
  let id = sessionStorage.getItem(KEY);
  if (!id) { id = uid(); sessionStorage.setItem(KEY, id); }
  return id;
}

const WELCOME: Message = {
  id: "welcome",
  role: "assistant",
  text: "Hello! Welcome to MSD Solicitors. I\u2019m here to help with any questions about our immigration and family law services. How can I assist you today?",
};

// ─── Component ───────────────────────────────────────────────────────────────
export default function N8nChatWidget() {
  const [open, setOpen]       = useState(false);
  const [messages, setMessages] = useState<Message[]>([WELCOME]);
  const [input, setInput]     = useState("");
  const [loading, setLoading] = useState(false);
  const [unread, setUnread]   = useState(0);
  const sessionId             = useRef<string>("");
  const bottomRef             = useRef<HTMLDivElement>(null);
  const inputRef              = useRef<HTMLTextAreaElement>(null);

  useEffect(() => { sessionId.current = getOrCreateSessionId(); }, []);

  // Auto-scroll
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Focus input + clear unread on open
  useEffect(() => {
    if (open) {
      setUnread(0);
      setTimeout(() => inputRef.current?.focus(), 120);
    }
  }, [open]);

  // ─── Send ─────────────────────────────────────────────────────────────────
  const send = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { id: uid(), role: "user", text };
    setMessages(prev => [...prev, userMsg]);
    setInput("");
    // Reset textarea height
    if (inputRef.current) inputRef.current.style.height = "auto";
    setLoading(true);

    try {
      const res = await fetch("/api/chat", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chatInput: text,
          sessionId: sessionId.current,
        }),
      });

      const data = await res.json();

      if (!res.ok) {
        throw new Error(data?.error ?? `HTTP ${res.status}`);
      }

      const reply = data?.output ?? "I\u2019ve received your message. A member of our team will follow up shortly.";

      setMessages(prev => [...prev, { id: uid(), role: "assistant", text: reply }]);
      if (!open) setUnread(n => n + 1);
    } catch (err: unknown) {
      const msg =
        err instanceof Error ? err.message : "Connection problem. Please try again.";
      setMessages(prev => [
        ...prev,
        {
          id: uid(),
          role: "error",
          text: `${msg} You can also call us on 020 7123 4567.`,
        },
      ]);
    } finally {
      setLoading(false);
    }
  }, [input, loading, open]);

  const onKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) { e.preventDefault(); send(); }
  };

  const onInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
  };

  const toggle = () => setOpen(v => !v);

  // ─── Render ───────────────────────────────────────────────────────────────
  return (
    <>
      {/* ══ CHAT WINDOW ══════════════════════════════════════════════════════ */}
      <div
        role="dialog"
        aria-label="MSD Solicitors AI Chat Assistant"
        aria-modal="true"
        aria-hidden={!open}
        className={cn(
          "fixed z-[60] right-4 bottom-24 transition-all duration-300 ease-out",
          "w-[360px] max-w-[calc(100vw-2rem)]",
          open
            ? "opacity-100 scale-100 translate-y-0 pointer-events-auto"
            : "opacity-0 scale-95 translate-y-4 pointer-events-none"
        )}
      >
        <div className="flex flex-col rounded-2xl overflow-hidden bg-white border border-gray-100 shadow-[0_24px_64px_rgba(11,31,63,0.28)]" style={{ height: 520, maxHeight: "80vh" }}>

          {/* ── Header ───────────────────────────────────────────────────── */}
          <div className="flex items-center justify-between px-4 py-3 bg-gradient-to-r from-[#0B1F3F] to-[#102A56] shrink-0">
            <div className="flex items-center gap-3">
              {/* Bot avatar */}
              <div className="relative shrink-0">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#E6C77A] to-[#C9A24B] flex items-center justify-center">
                  <Bot className="w-4 h-4 text-[#0B1F3F]" aria-hidden="true" />
                </div>
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#0B1F3F]" />
              </div>
              <div>
                <p className="text-white font-semibold text-[13px] leading-tight">MSD Legal Assistant</p>
                <p className="text-white/50 text-[11px] leading-none mt-0.5">
                  {loading ? "Typing…" : "Online"}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-0.5">
              <button
                onClick={toggle}
                aria-label="Minimise chat"
                className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
              >
                <ChevronDown className="w-4 h-4" aria-hidden="true" />
              </button>
              <button
                onClick={toggle}
                aria-label="Close chat"
                className="p-1.5 rounded-lg text-white/50 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
              >
                <X className="w-4 h-4" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* ── Disclaimer ───────────────────────────────────────────────── */}
          <div className="bg-[#FAF7F0] border-b border-gray-100 px-4 py-2 shrink-0">
            <p className="text-[10.5px] text-[#6B7280] text-center leading-relaxed">
              General guidance only — not legal advice.{" "}
              <a href="/book-a-consultation" onClick={() => setOpen(false)} className="text-[#C9A24B] hover:underline font-medium">
                Book a consultation
              </a>{" "}
              for specific advice.
            </p>
          </div>

          {/* ── Messages ─────────────────────────────────────────────────── */}
          <div className="flex-1 overflow-y-auto px-4 py-4 space-y-3" aria-live="polite">
            {messages.map(msg => (
              <div
                key={msg.id}
                className={cn(
                  "flex gap-2 max-w-[88%]",
                  msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto"
                )}
              >
                {/* Bot icon */}
                {msg.role !== "user" && (
                  <div className={cn(
                    "w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-1",
                    msg.role === "error" ? "bg-red-100" : "bg-gradient-to-br from-[#E6C77A] to-[#C9A24B]"
                  )}>
                    {msg.role === "error"
                      ? <AlertCircle className="w-3.5 h-3.5 text-red-500" aria-hidden="true" />
                      : <Bot className="w-3.5 h-3.5 text-[#0B1F3F]" aria-hidden="true" />
                    }
                  </div>
                )}

                {/* Bubble */}
                <div className={cn(
                  "px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed shadow-sm",
                  msg.role === "user"
                    ? "bg-gradient-to-br from-[#0B1F3F] to-[#102A56] text-white rounded-tr-sm"
                    : msg.role === "error"
                    ? "bg-red-50 text-red-700 border border-red-200 rounded-tl-sm"
                    : "bg-white text-[#1F2937] border border-gray-100 rounded-tl-sm"
                )}>
                  {msg.text.split("\n").map((line, i, arr) => (
                    <span key={i}>{line}{i < arr.length - 1 && <br />}</span>
                  ))}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {loading && (
              <div className="flex gap-2 mr-auto">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#E6C77A] to-[#C9A24B] flex items-center justify-center shrink-0 mt-1">
                  <Bot className="w-3.5 h-3.5 text-[#0B1F3F]" aria-hidden="true" />
                </div>
                <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                  <div className="flex items-center gap-1.5" aria-label="Assistant is typing">
                    {[0, 0.15, 0.3].map((delay, i) => (
                      <span
                        key={i}
                        className="w-2 h-2 rounded-full bg-[#C9A24B] animate-bounce"
                        style={{ animationDelay: `${delay}s` }}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* ── Input ────────────────────────────────────────────────────── */}
          <div className="px-4 pb-4 pt-3 border-t border-gray-100 bg-white shrink-0">
            <div className="flex items-end gap-2 bg-[#FAF7F0] rounded-xl border border-gray-200 px-3 py-2.5 focus-within:border-[#C9A24B] focus-within:ring-2 focus-within:ring-[#C9A24B]/20 transition-all duration-150">
              <textarea
                ref={inputRef}
                value={input}
                onChange={onInput}
                onKeyDown={onKeyDown}
                rows={1}
                disabled={loading}
                placeholder="Type your message…"
                aria-label="Type your message"
                className="flex-1 bg-transparent resize-none text-[13px] text-[#1F2937] placeholder:text-[#9CA3AF] outline-none leading-relaxed max-h-[120px] disabled:opacity-50"
              />
              <button
                onClick={send}
                disabled={!input.trim() || loading}
                aria-label="Send message"
                className={cn(
                  "shrink-0 w-8 h-8 rounded-lg flex items-center justify-center transition-all duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]",
                  input.trim() && !loading
                    ? "bg-gradient-to-br from-[#E6C77A] to-[#C9A24B] text-[#0B1F3F] hover:opacity-90 shadow-sm"
                    : "bg-gray-200 text-gray-400 cursor-not-allowed"
                )}
              >
                {loading
                  ? <Loader2 className="w-3.5 h-3.5 animate-spin" aria-hidden="true" />
                  : <Send className="w-3.5 h-3.5" aria-hidden="true" />
                }
              </button>
            </div>
            <p className="text-[10px] text-[#9CA3AF] text-center mt-1.5">
              <kbd className="font-mono bg-gray-100 px-1 py-0.5 rounded text-[9px]">Enter</kbd> to send ·{" "}
              <kbd className="font-mono bg-gray-100 px-1 py-0.5 rounded text-[9px]">Shift+Enter</kbd> for new line
            </p>
          </div>

        </div>
      </div>

      {/* ══ LAUNCHER BUTTON ══════════════════════════════════════════════════ */}
      <button
        onClick={toggle}
        aria-label={open ? "Close AI assistant" : "Chat with our AI assistant"}
        aria-expanded={open}
        className={cn(
          "fixed z-[60] bottom-6 right-5",
          "w-14 h-14 rounded-full",
          "flex items-center justify-center",
          "shadow-[0_4px_20px_rgba(11,31,63,0.35)]",
          "hover:scale-110 hover:shadow-[0_8px_32px_rgba(11,31,63,0.45)]",
          "transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C9A24B] focus-visible:ring-offset-2",
          open ? "bg-[#0B1F3F]" : "bg-gradient-to-br from-[#0B1F3F] to-[#102A56]"
        )}
      >
        {open
          ? <X className="w-6 h-6 text-white" aria-hidden="true" />
          : <MessageSquare className="w-6 h-6 text-[#C9A24B]" aria-hidden="true" fill="currentColor" />
        }

        {/* Unread badge */}
        {!open && unread > 0 && (
          <span
            aria-label={`${unread} unread message${unread > 1 ? "s" : ""}`}
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white"
          >
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>
    </>
  );
}
