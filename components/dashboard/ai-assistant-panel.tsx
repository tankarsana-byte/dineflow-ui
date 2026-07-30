"use client";

import * as React from "react";
import { motion } from "framer-motion";
import { Sparkles, Send, Bot } from "lucide-react";

import { Card, CardContent, CardHeader, CardTitle, CardDescription } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Badge } from "@/components/ui/badge";
import { aiSuggestions } from "@/lib/data/ai";

const SAMPLE_CONVERSATION = [
  { role: "assistant" as const, text: "Hi Ritika! Kitchen load is at 76% and 2 tickets are running late on the Wok station. Want me to notify the head chef?" },
  { role: "user" as const, text: "Yes, and check if we have enough paneer for tonight." },
  { role: "assistant" as const, text: "Notified. Paneer is critical — 3.2kg left, enough for ~40 more orders. I'd suggest placing a reorder before 6 PM." },
];

export function AiAssistantPanel() {
  const [input, setInput] = React.useState("");

  return (
    <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
      <Card className="lg:col-span-2">
        <CardHeader className="flex flex-row items-center gap-3 space-y-0">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-primary-500 to-accent-500 text-white shadow-soft">
            <Sparkles className="h-5 w-5" />
          </div>
          <div>
            <CardTitle>DineFlow AI Assistant</CardTitle>
            <CardDescription>Ask about orders, inventory, staffing, or tonight&apos;s covers</CardDescription>
          </div>
        </CardHeader>
        <CardContent>
          <div className="space-y-4 rounded-xl border border-border bg-muted/30 p-4">
            {SAMPLE_CONVERSATION.map((msg, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: i * 0.08 }}
                className={`flex gap-2.5 ${msg.role === "user" ? "flex-row-reverse" : ""}`}
              >
                {msg.role === "assistant" && (
                  <div className="flex h-7 w-7 shrink-0 items-center justify-center rounded-full bg-primary-600 text-white">
                    <Bot className="h-3.5 w-3.5" />
                  </div>
                )}
                <div
                  className={`max-w-[80%] rounded-2xl px-3.5 py-2.5 text-sm leading-relaxed ${
                    msg.role === "assistant"
                      ? "rounded-tl-sm bg-card border border-border"
                      : "rounded-tr-sm bg-primary-600 text-white"
                  }`}
                >
                  {msg.text}
                </div>
              </motion.div>
            ))}
          </div>
          <form
            className="mt-4 flex items-center gap-2"
            onSubmit={(e) => {
              e.preventDefault();
              setInput("");
            }}
          >
            <Input
              value={input}
              onChange={(e) => setInput(e.target.value)}
              placeholder="Ask DineFlow AI anything about your restaurant..."
              className="flex-1"
            />
            <Button type="submit" size="icon" aria-label="Send message">
              <Send className="h-4 w-4" />
            </Button>
          </form>
          <p className="mt-2 text-center text-[11px] text-muted-foreground">
            UI preview only — responses are not yet connected to a live model.
          </p>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle>Smart Suggestions</CardTitle>
          <CardDescription>Auto-generated from live restaurant signals</CardDescription>
        </CardHeader>
        <CardContent className="space-y-3">
          {aiSuggestions.map((s) => (
            <div key={s.id} className="rounded-lg border border-border p-3">
              <div className="mb-1 flex items-center justify-between gap-2">
                <p className="text-sm font-medium leading-snug">{s.title}</p>
                <Badge
                  variant={s.impact === "high" ? "destructive" : s.impact === "medium" ? "warning" : "muted"}
                  className="shrink-0 text-[10px] capitalize"
                >
                  {s.impact}
                </Badge>
              </div>
              <p className="text-xs text-muted-foreground">{s.description}</p>
              <Badge variant="outline" className="mt-2 text-[10px]">
                {s.category}
              </Badge>
            </div>
          ))}
        </CardContent>
      </Card>
    </div>
  );
}
