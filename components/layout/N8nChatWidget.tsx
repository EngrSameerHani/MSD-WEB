"use client";

import { useState, useEffect, useRef, useCallback } from "react";
import { X, Send, MessageSquare, Bot, User, Loader2, AlertCircle, ChevronDown } from "lucide-react";
import { cn } from "@/lib/utils";

// ─── Config ──────────────────────────────────────────────────────────────────
const WEBHOOK_URL =
  "https://sameerrrhani.app.n8n.cloud/webhook/050ef829-e5b8-484b-9ed9-cd5d229ea3a8/chat";

const WELCOME_MESSAGE =
  "Hello! Welcome to MSD Solicitors. How can I help you today?";

// ─── Types ───────────────────────────────────────────────────────────────────
type Role = "user" | "assistant" | "error";

interface Message {
  id: string;
  role: Role;
  text: string;
  ts: number;
}

// ─── Helpers ─────────────────────────────────────────────────────────────────
function uid() {
  return Math.random().toString(36).slice(2) + Date.now().toString(36);
}

function getSessionId(): string {
  if (typeof window === "undefined") return uid();
  const key = "msd_chat_session";
  let id = sessionStorage.getItem(key);
  if (!id) {
    id = uid();
    sessionStorage.setItem(key, id);
  }
  return id;
}

// ─── Component ───────────────────────────────────────────────────────────────
export default function N8nChatWidget() {
  const [open, setOpen]       = useState(false);
  const [messages, setMessages] = useState<Message[]>([
    { id: "welcome", role: "assistant", text: WELCOME_MESSAGE, ts: Date.now() },
  ]);
  const [input, setInput]     = useState("");
  const [loading, setLoading] = useState(false);
  const [unread, setUnread]   = useState(0);
  const sessionId             = useRef(uid());
  const bottomRef             = useRef<HTMLDivElement>(null);
  const inputRef              = useRef<HTMLTextAreaElement>(null);

  // Initialise session ID once on mount
  useEffect(() => {
    sessionId.current = getSessionId();
  }, []);

  // Scroll to latest message
  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, loading]);

  // Focus input when chat opens
  useEffect(() => {
    if (open) {
      setUnread(0);
      setTimeout(() => inputRef.current?.focus(), 150);
    }
  }, [open]);

  // ─── Send message ──────────────────────────────────────────────────────────
  const sendMessage = useCallback(async () => {
    const text = input.trim();
    if (!text || loading) return;

    const userMsg: Message = { id: uid(), role: "user", text, ts: Date.now() };
    setMessages((prev) => [...prev, userMsg]);
    setInput("");
    setLoading(true);

    try {
      const res = await fetch(WEBHOOK_URL, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          sessionId: sessionId.current,
          action: "sendMessage",
          chatInput: text,
        }),
      });

      if (!res.ok) throw new Error(`HTTP ${res.status}`);

      const data = await res.json();

      // n8n Chat Trigger returns { output: "..." } or { text: "..." } or { message: "..." }
      const reply: string =
        data?.output ??
        data?.text ??
        data?.message ??
        data?.response ??
        (typeof data === "string" ? data : null) ??
        "I received your message. A member of our team will follow up shortly.";

      const botMsg: Message = {
        id: uid(),
        role: "assistant",
        text: reply,
        ts: Date.now(),
      };

      setMessages((prev) => [...prev, botMsg]);

      // If chat is closed, increment unread badge
      if (!open) setUnread((n) => n + 1);
    } catch (err) {
      console.error("[N8n Chat]", err);
      setMessages((prev) => [
        ...prev,
        {
          id: uid(),
          role: "error",
          text: "Sorry, I couldn't connect right now. Please try again or call us on 020 7123 4567.",
          ts: Date.now(),
        },
      ]);
    } finally {
      setLoading(false);
    }
  }, [input, loading, open]);

  // Send on Enter (Shift+Enter = newline)
  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if (e.key === "Enter" && !e.shiftKey) {
      e.preventDefault();
      sendMessage();
    }
  };

  // Auto-resize textarea
  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    setInput(e.target.value);
    e.target.style.height = "auto";
    e.target.style.height = Math.min(e.target.scrollHeight, 120) + "px";
  };

  const toggleOpen = () => setOpen((v) => !v);

  // ─── Render ────────────────────────────────────────────────────────────────
  return (
    <>
      {/* ══ CHAT WINDOW ══════════════════════════════════════════════════════ */}
      <div
        role="dialog"
        aria-label="MSD Solicitors AI Assistant"
        aria-modal="true"
        aria-hidden={!open}
        className={cn(
          // Position — sits above WhatsApp button (which is at bottom-6)
          // Desktop: fixed bottom-right; Mobile: full-width near bottom
          "fixed z-[60] transition-all duration-300 ease-out",
          "right-4 bottom-[5.5rem]",
          "w-[360px] max-w-[calc(100vw-2rem)]",
          "sm:w-[380px]",
          open
            ? "opacity-100 scale-100 pointer-events-auto translate-y-0"
            : "opacity-0 scale-95 pointer-events-none translate-y-4"
        )}
      >
        <div className="flex flex-col rounded-2xl overflow-hidden shadow-[0_24px_64px_rgba(11,31,63,0.3)] border border-gray-100 bg-white h-[520px] max-h-[80vh]">

          {/* ── Header ── */}
          <div className="flex items-center justify-between px-4 py-3.5 bg-gradient-to-r from-[#0B1F3F] to-[#102A56] shrink-0">
            <div className="flex items-center gap-3">
              {/* Avatar */}
              <div className="relative">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-[#E6C77A] to-[#C9A24B] flex items-center justify-center">
                  <Bot className="w-4.5 h-4.5 text-[#0B1F3F]" aria-hidden="true" />
                </div>
                {/* Online dot */}
                <span className="absolute bottom-0 right-0 w-2.5 h-2.5 bg-emerald-400 rounded-full border-2 border-[#0B1F3F]" aria-label="Online" />
              </div>
              {/* Name + status */}
              <div>
                <p className="text-white font-semibold text-[13.5px] leading-tight font-sans">
                  MSD Legal Assistant
                </p>
                <p className="text-white/55 text-[11px] leading-none mt-0.5">
                  Typically replies instantly
                </p>
              </div>
            </div>

            {/* Controls */}
            <div className="flex items-center gap-1">
              <button
                onClick={toggleOpen}
                aria-label="Minimise chat"
                className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
              >
                <ChevronDown className="w-4.5 h-4.5" aria-hidden="true" />
              </button>
              <button
                onClick={toggleOpen}
                aria-label="Close chat"
                className="p-1.5 rounded-lg text-white/60 hover:text-white hover:bg-white/10 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#C9A24B]"
              >
                <X className="w-4.5 h-4.5" aria-hidden="true" />
              </button>
            </div>
          </div>

          {/* ── Disclaimer strip ── */}
          <div className="bg-[#FAF7F0] px-4 py-2 border-b border-gray-100 shrink-0">
            <p className="text-[10.5px] text-[#6B7280] text-center leading-relaxed">
              For general guidance only — not legal advice.{" "}
              <a href="/book-a-consultation" className="text-[#C9A24B] hover:underline font-medium" onClick={() => setOpen(false)}>
                Book a consultation
              </a>{" "}
              for specific advice.
            </p>
          </div>

          {/* ── Messages ── */}
          <div
            className="flex-1 overflow-y-auto px-4 py-4 space-y-3 scroll-smooth"
            aria-live="polite"
            aria-label="Chat messages"
          >
            {messages.map((msg) => (
              <div
                key={msg.id}
                className={cn(
                  "flex gap-2.5 max-w-[90%]",
                  msg.role === "user" ? "ml-auto flex-row-reverse" : "mr-auto flex-row"
                )}
              >
                {/* Avatar icon */}
                {msg.role !== "user" && (
                  <div className={cn(
                    "w-7 h-7 rounded-full flex items-center justify-center shrink-0 mt-0.5",
                    msg.role === "error"
                      ? "bg-red-100"
                      : "bg-gradient-to-br from-[#E6C77A] to-[#C9A24B]"
                  )}>
                    {msg.role === "error"
                      ? <AlertCircle className="w-3.5 h-3.5 text-red-500" aria-hidden="true" />
                      : <Bot className="w-3.5 h-3.5 text-[#0B1F3F]" aria-hidden="true" />
                    }
                  </div>
                )}

                {/* Bubble */}
                <div
                  className={cn(
                    "px-3.5 py-2.5 rounded-2xl text-[13px] leading-relaxed shadow-sm",
                    msg.role === "user"
                      ? "bg-gradient-to-br from-[#0B1F3F] to-[#102A56] text-white rounded-tr-sm"
                      : msg.role === "error"
                      ? "bg-red-50 text-red-700 border border-red-200 rounded-tl-sm"
                      : "bg-white text-[#1F2937] border border-gray-100 rounded-tl-sm"
                  )}
                >
                  {/* Render line breaks */}
                  {msg.text.split("\n").map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < msg.text.split("\n").length - 1 && <br />}
                    </span>
                  ))}
                </div>
              </div>
            ))}

            {/* Typing indicator */}
            {loading && (
              <div className="flex gap-2.5 mr-auto">
                <div className="w-7 h-7 rounded-full bg-gradient-to-br from-[#E6C77A] to-[#C9A24B] flex items-center justify-center shrink-0">
                  <Bot className="w-3.5 h-3.5 text-[#0B1F3F]" aria-hidden="true" />
                </div>
                <div className="bg-white border border-gray-100 rounded-2xl rounded-tl-sm px-4 py-3 shadow-sm">
                  <div className="flex items-center gap-1.5" aria-label="Assistant is typing">
                    {[0, 1, 2].map((i) => (
                      <span
                        key={i}
                        className="w-2 h-2 rounded-full bg-[#C9A24B] animate-bounce"
                        style={{ animationDelay: `${i * 0.15}s` }}
                        aria-hidden="true"
                      />
                    ))}
                  </div>
                </div>
              </div>
            )}

            <div ref={bottomRef} />
          </div>

          {/* ── Input ── */}
          <div className="px-4 pb-4 pt-3 border-t border-gray-100 bg-white shrink-0">
            <div className="flex items-end gap-2 bg-[#FAF7F0] rounded-xl border border-gray-200 px-3 py-2 focus-within:border-[#C9A24B] focus-within:ring-2 focus-within:ring-[#C9A24B]/20 transition-all duration-150">
              <textarea
                ref={inputRef}
                value={input}
                onChange={handleInput}
                onKeyDown={handleKeyDown}
                rows={1}
                placeholder="Type your message…"
                aria-label="Chat message input"
                disabled={loading}
                className="flex-1 bg-transparent resize-none text-[13px] text-[#1F2937] placeholder:text-[#9CA3AF] outline-none leading-relaxed max-h-[120px] disabled:opacity-60"
                style={{ height: "auto" }}
              />
              <button
                onClick={sendMessage}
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
            <p className="text-[10px] text-[#9CA3AF] text-center mt-2">
              Press <kbd className="font-mono bg-gray-100 px-1 rounded text-[9px]">Enter</kbd> to send ·{" "}
              <kbd className="font-mono bg-gray-100 px-1 rounded text-[9px]">Shift+Enter</kbd> for new line
            </p>
          </div>

        </div>
      </div>

      {/* ══ LAUNCHER BUTTON ══════════════════════════════════════════════════ */}
      <button
        onClick={toggleOpen}
        aria-label={open ? "Close AI assistant" : "Open AI assistant"}
        aria-expanded={open}
        className={cn(
          // Position: bottom-right, above WhatsApp button
          // WhatsApp is at bottom-6 (1.5rem = 24px), h-14 (56px) → top of WA = 80px from bottom
          // We sit above: bottom-[5.5rem] = 88px, our h-14 = 56px
          "fixed z-[60] bottom-[5.5rem] right-5",
          "w-14 h-14 rounded-full",
          "flex items-center justify-center",
          "shadow-[0_4px_20px_rgba(11,31,63,0.35)]",
          "hover:scale-110 hover:shadow-[0_8px_28px_rgba(11,31,63,0.45)]",
          "transition-all duration-200",
          "focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#C9A24B] focus-visible:ring-offset-2",
          open
            ? "bg-[#0B1F3F]"
            : "bg-gradient-to-br from-[#0B1F3F] to-[#102A56]"
        )}
      >
        {/* Toggle icon */}
        <div className={cn("transition-all duration-200", open ? "rotate-0 scale-100" : "rotate-0 scale-100")}>
          {open
            ? <X className="w-6 h-6 text-white" aria-hidden="true" />
            : <MessageSquare className="w-6 h-6 text-[#C9A24B]" aria-hidden="true" fill="currentColor" />
          }
        </div>

        {/* Unread badge */}
        {!open && unread > 0 && (
          <span
            className="absolute -top-1 -right-1 w-5 h-5 rounded-full bg-red-500 text-white text-[10px] font-bold flex items-center justify-center border-2 border-white"
            aria-label={`${unread} unread message${unread > 1 ? "s" : ""}`}
          >
            {unread > 9 ? "9+" : unread}
          </span>
        )}
      </button>
    </>
  );
}
