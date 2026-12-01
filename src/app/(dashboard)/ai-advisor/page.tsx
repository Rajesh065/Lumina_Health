"use client";

import { useState, useRef, useEffect } from "react";
import { Header } from "@/components/layout/Header";
import { chatHistory as initialHistory } from "@/lib/data/mock";
import type { ChatMessage } from "@/lib/types";
import { generateId } from "@/lib/utils";

const replies: Record<string, string> = {
  wilson: "James Wilson (40M):\n• HTN + T2DM\n• Latest BP 138/88, HbA1c 7.2% (improving)\n• Meds: Metformin 500 BID, Lisinopril 10 daily\n• Next: Video visit Dec 2 — consider BP trend discussion.",
  garcia: "Maria Garcia (34F):\n• Asthma — control improving, rescue use down ~40%\n• Current: Albuterol PRN + Fluticasone BID\n• Allergies: Peanuts, Latex\n• Recent note: stable, continue current regimen.",
  bp: "For elevated BP trends: confirm home readings, review adherence, lifestyle (sodium, activity), and consider titration of current ACEI or adding a thiazide if confirmed. Always check recent labs (K+, Cr).",
  default: "I can summarize patients, review medications, flag risks, or discuss guideline-oriented next steps. Try asking about a specific patient (e.g. James Wilson) or a topic like blood pressure management.",
};

function getReply(msg: string): string {
  const l = msg.toLowerCase();
  if (l.includes("wilson") || l.includes("james")) return replies.wilson;
  if (l.includes("garcia") || l.includes("maria")) return replies.garcia;
  if (l.includes("blood pressure") || l.includes("bp") || l.includes("hypertension")) return replies.bp;
  return replies.default;
}

export default function AIAdvisorPage() {
  const [messages, setMessages] = useState<ChatMessage[]>(initialHistory);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const bottomRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping]);

  const send = async () => {
    if (!input.trim() || isTyping) return;
    const userMsg: ChatMessage = { id: generateId(), role: "user", content: input.trim(), timestamp: new Date().toISOString() };
    setMessages((m) => [...m, userMsg]);
    setInput("");
    setIsTyping(true);
    await new Promise((r) => setTimeout(r, 700 + Math.random() * 600));
    setMessages((m) => [...m, { id: generateId(), role: "assistant", content: getReply(userMsg.content), timestamp: new Date().toISOString() }]);
    setIsTyping(false);
  };

  return (
    <>
      <Header title="AI Clinical Advisor" />
      <div className="flex h-[calc(100vh-4rem)] flex-col">
        <div className="flex-1 overflow-y-auto p-6">
          <div className="mx-auto max-w-3xl space-y-4">
            {messages.map((msg) => (
              <div key={msg.id} className={`flex ${msg.role === "user" ? "justify-end" : "justify-start"}`}>
                <div className={`max-w-[80%] rounded-2xl px-4 py-3 text-sm leading-relaxed whitespace-pre-line ${
                  msg.role === "user" ? "bg-teal-600 text-white" : "bg-white border border-zinc-200 text-zinc-800 dark:bg-zinc-900 dark:border-zinc-700 dark:text-zinc-100"
                }`}>
                  {msg.content}
                </div>
              </div>
            ))}
            {isTyping && (
              <div className="flex justify-start">
                <div className="rounded-2xl border border-zinc-200 bg-white px-4 py-3 dark:border-zinc-700 dark:bg-zinc-900">
                  <span className="inline-flex gap-1">
                    <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-400" style={{ animationDelay: "0ms" }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-400" style={{ animationDelay: "150ms" }} />
                    <span className="h-2 w-2 animate-bounce rounded-full bg-zinc-400" style={{ animationDelay: "300ms" }} />
                  </span>
                </div>
              </div>
            )}
            <div ref={bottomRef} />
          </div>
        </div>
        <div className="border-t border-zinc-200 bg-white p-4 dark:border-zinc-800 dark:bg-zinc-950">
          <div className="mx-auto flex max-w-3xl gap-3">
            <input type="text" value={input} onChange={(e) => setInput(e.target.value)} onKeyDown={(e) => e.key === "Enter" && send()}
              placeholder="Ask about a patient, meds, BP management..."
              className="flex-1 rounded-xl border border-zinc-200 bg-zinc-50 px-4 py-3 text-sm outline-none focus:border-teal-500 focus:ring-2 focus:ring-teal-500/20 dark:border-zinc-700 dark:bg-zinc-900 dark:text-white" />
            <button onClick={send} disabled={!input.trim() || isTyping}
              className="rounded-xl bg-teal-600 px-6 py-3 text-sm font-semibold text-white transition hover:bg-teal-700 disabled:opacity-50">
              Send
            </button>
          </div>
          <p className="mx-auto mt-2 max-w-3xl text-center text-xs text-zinc-400">
            Demo clinical assistant. Production systems would integrate with EHR + approved LLMs under clinical governance.
          </p>
        </div>
      </div>
    </>
  );
}
