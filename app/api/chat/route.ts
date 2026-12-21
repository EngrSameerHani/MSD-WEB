import { NextRequest, NextResponse } from "next/server";

const N8N_WEBHOOK_URL =
  "https://sameerrrhani.app.n8n.cloud/webhook/050ef829-e5b8-484b-9ed9-cd5d229ea3a8/chat";

// Simple in-memory rate limiter — 20 messages per minute per IP
const rateMap = new Map<string, { count: number; reset: number }>();

function checkRate(ip: string): boolean {
  const now = Date.now();
  const entry = rateMap.get(ip);
  if (!entry || now > entry.reset) {
    rateMap.set(ip, { count: 1, reset: now + 60_000 });
    return true;
  }
  if (entry.count >= 20) return false;
  entry.count++;
  return true;
}

export async function POST(req: NextRequest) {
  const ip = req.headers.get("x-forwarded-for")?.split(",")[0] ?? "unknown";

  if (!checkRate(ip)) {
    return NextResponse.json({ error: "Too many requests" }, { status: 429 });
  }

  let body: { chatInput?: string; sessionId?: string };
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid JSON" }, { status: 400 });
  }

  const { chatInput, sessionId } = body;

  if (!chatInput || typeof chatInput !== "string" || chatInput.trim().length === 0) {
    return NextResponse.json({ error: "chatInput is required" }, { status: 422 });
  }

  try {
    const upstream = await fetch(N8N_WEBHOOK_URL, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
      },
      body: JSON.stringify({
        chatInput: chatInput.trim(),
        sessionId: sessionId ?? "default",
        action: "sendMessage",
      }),
      // 25 second timeout via AbortController
      signal: AbortSignal.timeout(25_000),
    });

    if (!upstream.ok) {
      console.error("[chat proxy] n8n returned", upstream.status);
      return NextResponse.json(
        { error: `Upstream error ${upstream.status}` },
        { status: 502 }
      );
    }

    const data = await upstream.json();

    // n8n Chat Trigger response shape can be any of these
    const output: string =
      data?.output ??
      data?.text ??
      data?.message ??
      data?.response ??
      data?.answer ??
      (typeof data === "string" ? data : null) ??
      "I received your message. A member of our team will be in touch shortly.";

    return NextResponse.json({ output });
  } catch (err: unknown) {
    const isTimeout =
      err instanceof Error && err.name === "TimeoutError";
    console.error("[chat proxy]", err);
    return NextResponse.json(
      {
        error: isTimeout
          ? "The assistant is taking too long to respond. Please try again."
          : "Could not reach the assistant right now.",
      },
      { status: 502 }
    );
  }
}
