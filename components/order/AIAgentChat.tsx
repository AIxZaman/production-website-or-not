"use client";

import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useRef, useState } from "react";
import QuoteDisplay from "@/components/order/QuoteDisplay";
import { AI_CHAT_STEPS, generateQuote } from "@/lib/order";
import { cn } from "@/lib/utils";
import type { ChatMessage, GeneratedQuote } from "@/types";

export default function AIAgentChat() {
  const [messages, setMessages] = useState<ChatMessage[]>([]);
  const [currentStep, setCurrentStep] = useState(0);
  const [inputValue, setInputValue] = useState("");
  const [answers, setAnswers] = useState<Record<string, string>>({});
  const [quote, setQuote] = useState<GeneratedQuote | null>(null);
  const [isTyping, setIsTyping] = useState(false);
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);
  const initialized = useRef(false);

  const step = AI_CHAT_STEPS[currentStep];
  const isComplete = currentStep >= AI_CHAT_STEPS.length;

  useEffect(() => {
    if (!initialized.current) {
      initialized.current = true;
      addAgentMessage(AI_CHAT_STEPS[0].question);
    }
  }, []);

  useEffect(() => {
    chatEndRef.current?.scrollIntoView({ behavior: "smooth" });
  }, [messages, isTyping, quote]);

  const addAgentMessage = (content: string) => {
    setIsTyping(true);
    setTimeout(() => {
      setMessages((prev) => [
        ...prev,
        { id: `agent-${Date.now()}`, role: "agent", content },
      ]);
      setIsTyping(false);
    }, 600);
  };

  const addUserMessage = (content: string) => {
    setMessages((prev) => [
      ...prev,
      { id: `user-${Date.now()}`, role: "user", content },
    ]);
  };

  const advanceStep = (answer: string) => {
    if (!step) return;

    const newAnswers = { ...answers, [step.id]: answer };
    setAnswers(newAnswers);

    const nextStep = currentStep + 1;
    setCurrentStep(nextStep);

    if (nextStep >= AI_CHAT_STEPS.length) {
      setTimeout(() => {
        addAgentMessage("Generating your personalized quote...");
        setTimeout(() => {
          setQuote(generateQuote(newAnswers));
        }, 1000);
      }, 400);
    } else {
      setTimeout(() => {
        addAgentMessage(AI_CHAT_STEPS[nextStep].question);
      }, 400);
    }
  };

  const handleChoice = (choice: string) => {
    addUserMessage(choice);
    advanceStep(choice);
  };

  const handleTextSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const value = inputValue.trim();
    if (!step) return;

    if (!value && !step.optional) return;

    addUserMessage(value || "(Skipped)");
    setInputValue("");
    advanceStep(value);
  };

  const handleReset = () => {
    setMessages([]);
    setCurrentStep(0);
    setAnswers({});
    setQuote(null);
    setInputValue("");
    setTimeout(() => addAgentMessage(AI_CHAT_STEPS[0].question), 100);
  };

  if (quote) {
    return <QuoteDisplay quote={quote} onReset={handleReset} />;
  }

  return (
    <div className="flex h-[520px] flex-col overflow-hidden rounded-2xl glass">
      {/* Chat header */}
      <div className="flex items-center gap-3 border-b border-glass-border px-5 py-4">
        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-accent/20">
          <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="currentColor" className="h-5 w-5 text-accent" aria-hidden="true">
            <path d="M4.913 2.658c2.075-.35 4.19-.408 6.279-.408 2.027 0 4.106.057 6.15.169a.75.75 0 01.582.649 6.753 6.753 0 011.995 4.098c1.518.188 3.047.408 4.584.666a.75.75 0 01.582.787 18.934 18.934 0 01-8.885 12.54 18.934 18.934 0 01-8.885-12.54.75.75 0 01.582-.787c1.537-.258 3.066-.478 4.584-.666a6.753 6.753 0 011.995-4.098.75.75 0 01.582-.649 41.1 41.1 0 016.279-.408z" />
          </svg>
        </div>
        <div>
          <p className="font-display text-sm font-semibold">Aither AI Agent</p>
          <p className="text-xs text-muted">
            {isComplete ? "Processing..." : `Step ${currentStep + 1} of ${AI_CHAT_STEPS.length}`}
          </p>
        </div>
        <div className="ml-auto flex items-center gap-1.5">
          <span className="relative flex h-2 w-2">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-green-400 opacity-75" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-green-500" />
          </span>
          <span className="text-xs text-muted">Online</span>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto px-5 py-4">
        <AnimatePresence initial={false}>
          {messages.map((msg) => (
            <motion.div
              key={msg.id}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              className={cn(
                "mb-3 flex",
                msg.role === "user" ? "justify-end" : "justify-start",
              )}
            >
              <div
                className={cn(
                  "max-w-[80%] rounded-2xl px-4 py-2.5 text-sm",
                  msg.role === "user"
                    ? "bg-accent text-white"
                    : "glass text-foreground",
                )}
              >
                {msg.content}
              </div>
            </motion.div>
          ))}
        </AnimatePresence>

        {isTyping && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            className="mb-3 flex justify-start"
          >
            <div className="glass flex gap-1 rounded-2xl px-4 py-3">
              {[0, 1, 2].map((i) => (
                <motion.span
                  key={i}
                  className="h-2 w-2 rounded-full bg-muted"
                  animate={{ y: [0, -4, 0] }}
                  transition={{ duration: 0.6, repeat: Infinity, delay: i * 0.15 }}
                />
              ))}
            </div>
          </motion.div>
        )}

        <div ref={chatEndRef} />
      </div>

      {/* Input area */}
      {!isComplete && step && !isTyping && (
        <div className="border-t border-glass-border px-5 py-4">
          {step.type === "choice" && step.options ? (
            <div className="flex flex-wrap gap-2">
              {step.options.map((option) => (
                <button
                  key={option}
                  type="button"
                  onClick={() => handleChoice(option)}
                  className="rounded-xl glass px-4 py-2 text-sm font-medium transition-all hover:border-accent/40 hover:bg-accent/10"
                >
                  {option}
                </button>
              ))}
            </div>
          ) : (
            <form onSubmit={handleTextSubmit} className="flex gap-2">
              <input
                ref={inputRef}
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder={step.placeholder}
                className="flex-1 rounded-xl border border-glass-border bg-glass-bg px-4 py-2.5 text-sm outline-none focus:border-accent/50 focus:ring-2 focus:ring-accent/20"
              />
              <button
                type="submit"
                disabled={!inputValue.trim() && !step.optional}
                className={cn(
                  "rounded-xl px-4 py-2.5 text-sm font-semibold transition-all",
                  inputValue.trim() || step.optional
                    ? "bg-accent text-white hover:bg-accent-glow"
                    : "cursor-not-allowed bg-glass-bg text-muted",
                )}
              >
                Send
              </button>
            </form>
          )}
        </div>
      )}
    </div>
  );
}
