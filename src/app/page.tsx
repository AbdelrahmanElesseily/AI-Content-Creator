"use client";

import { Thread } from "@/components/thread";
import { StreamProvider } from "@/providers/Stream";
import { ThreadProvider } from "@/providers/Thread";
import { ArtifactProvider } from "@/components/thread/artifact";
import { Toaster } from "@/components/ui/sonner";
import { useQueryState } from "nuqs";
import React, { useState, useEffect } from "react";

const AGENTS = [
  {
    id: "idea_explorer",
    icon: "💡",
    name: "Idea Explorer",
    description:
      "Discover trending topics and viral content ideas powered by real-time web search",
    tag: "TRENDING",
  },
  {
    id: "script_writer",
    icon: "📝",
    name: "Script Writer",
    description:
      "Generate professional scripts for YouTube, podcasts, presentations and more",
    tag: "GENERATE",
  },
];

// ─── Welcome Screen ───────────────────────────────────────────────────────────
function WelcomeScreen({ onSelect }: { onSelect: (id: string) => void }) {
  const [hovered, setHovered] = useState<string | null>(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    setTimeout(() => setVisible(true), 50);
  }, []);

  return (
    <div
      style={{
        minHeight: "100vh",
        backgroundColor: "#080B14",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        fontFamily: "'Georgia', 'Times New Roman', serif",
        padding: "40px 20px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Background grid */}
      <div
        style={{
          position: "absolute",
          inset: 0,
          backgroundImage: `
          linear-gradient(rgba(99,102,241,0.04) 1px, transparent 1px),
          linear-gradient(90deg, rgba(99,102,241,0.04) 1px, transparent 1px)
        `,
          backgroundSize: "60px 60px",
          pointerEvents: "none",
        }}
      />

      {/* Glow top */}
      <div
        style={{
          position: "absolute",
          top: "-200px",
          left: "50%",
          transform: "translateX(-50%)",
          width: "600px",
          height: "400px",
          background:
            "radial-gradient(ellipse, rgba(99,102,241,0.15) 0%, transparent 70%)",
          pointerEvents: "none",
        }}
      />

      {/* Content */}
      <div
        style={{
          position: "relative",
          zIndex: 1,
          textAlign: "center",
          opacity: visible ? 1 : 0,
          transform: visible ? "translateY(0)" : "translateY(20px)",
          transition: "opacity 0.6s ease, transform 0.6s ease",
          maxWidth: "680px",
          width: "100%",
        }}
      >
        {/* Badge */}
        <div
          style={{
            display: "inline-flex",
            alignItems: "center",
            gap: "8px",
            backgroundColor: "rgba(99,102,241,0.12)",
            border: "1px solid rgba(99,102,241,0.3)",
            borderRadius: "100px",
            padding: "6px 16px",
            marginBottom: "32px",
          }}
        >
          <div
            style={{
              width: "6px",
              height: "6px",
              borderRadius: "50%",
              backgroundColor: "#6366f1",
              boxShadow: "0 0 8px #6366f1",
            }}
          />
          <span
            style={{
              color: "#a5b4fc",
              fontSize: "12px",
              letterSpacing: "0.1em",
              fontFamily: "monospace",
            }}
          >
            AI CONTENT STUDIO
          </span>
        </div>

        {/* Title */}
        <h1
          style={{
            fontSize: "clamp(36px, 6vw, 64px)",
            fontWeight: "400",
            color: "#f8fafc",
            margin: "0 0 16px 0",
            lineHeight: "1.1",
            letterSpacing: "-0.02em",
          }}
        >
          Create content that
          <br />
          <span
            style={{
              fontStyle: "italic",
              background: "linear-gradient(135deg, #6366f1, #a78bfa, #818cf8)",
              WebkitBackgroundClip: "text",
              WebkitTextFillColor: "transparent",
            }}
          >
            actually matters
          </span>
        </h1>

        {/* Subtitle */}
        <p
          style={{
            color: "#64748b",
            fontSize: "16px",
            lineHeight: "1.6",
            marginBottom: "56px",
            fontFamily: "system-ui, sans-serif",
            fontStyle: "normal",
          }}
        >
          Choose your AI agent to get started.
          <br />
          Find ideas or write professional scripts in seconds.
        </p>

        {/* Agent Buttons */}
        <div
          style={{
            display: "flex",
            gap: "16px",
            justifyContent: "center",
            flexWrap: "wrap",
          }}
        >
          {AGENTS.map((agent, i) => (
            <button
              key={agent.id}
              onClick={() => onSelect(agent.id)}
              onMouseEnter={() => setHovered(agent.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                width: "280px",
                padding: "28px 24px",
                backgroundColor:
                  hovered === agent.id
                    ? "rgba(99,102,241,0.1)"
                    : "rgba(15,18,30,0.8)",
                border:
                  hovered === agent.id
                    ? "1px solid rgba(99,102,241,0.6)"
                    : "1px solid rgba(255,255,255,0.08)",
                borderRadius: "16px",
                cursor: "pointer",
                textAlign: "left",
                transition: "all 0.25s ease",
                transform:
                  hovered === agent.id ? "translateY(-4px)" : "translateY(0)",
                boxShadow:
                  hovered === agent.id
                    ? "0 20px 40px rgba(99,102,241,0.15), 0 0 0 1px rgba(99,102,241,0.2)"
                    : "0 4px 20px rgba(0,0,0,0.3)",
                opacity: visible ? 1 : 0,
                animationDelay: `${i * 0.1}s`,
                backdropFilter: "blur(10px)",
              }}
            >
              {/* Tag */}
              <div
                style={{
                  display: "inline-block",
                  backgroundColor: "rgba(99,102,241,0.15)",
                  color: "#818cf8",
                  fontSize: "10px",
                  fontFamily: "monospace",
                  letterSpacing: "0.12em",
                  padding: "3px 8px",
                  borderRadius: "4px",
                  marginBottom: "16px",
                }}
              >
                {agent.tag}
              </div>

              {/* Icon */}
              <div style={{ fontSize: "32px", marginBottom: "12px" }}>
                {agent.icon}
              </div>

              {/* Name */}
              <div
                style={{
                  color: "#f1f5f9",
                  fontSize: "18px",
                  fontWeight: "600",
                  marginBottom: "8px",
                  fontFamily: "system-ui, sans-serif",
                }}
              >
                {agent.name}
              </div>

              {/* Description */}
              <div
                style={{
                  color: "#475569",
                  fontSize: "13px",
                  lineHeight: "1.5",
                  fontFamily: "system-ui, sans-serif",
                }}
              >
                {agent.description}
              </div>

              {/* Arrow */}
              <div
                style={{
                  marginTop: "20px",
                  color: hovered === agent.id ? "#6366f1" : "#334155",
                  fontSize: "18px",
                  transition: "all 0.25s ease",
                  transform:
                    hovered === agent.id ? "translateX(4px)" : "translateX(0)",
                }}
              >
                →
              </div>
            </button>
          ))}
        </div>

        {/* Footer */}
        <p
          style={{
            marginTop: "48px",
            color: "#1e293b",
            fontSize: "12px",
            fontFamily: "monospace",
            letterSpacing: "0.05em",
          }}
        >
          POWERED BY GROQ · TAVILY · LANGGRAPH
        </p>
      </div>
    </div>
  );
}

// ─── Chat Layout with Sidebar ─────────────────────────────────────────────────
function ChatLayout({
  activeAgent,
  onBack,
  onSwitch,
}: {
  activeAgent: string;
  onBack: () => void;
  onSwitch: (id: string) => void;
}) {
  const [hovered, setHovered] = useState<string | null>(null);
  const current = AGENTS.find((a) => a.id === activeAgent);

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        overflow: "hidden",
        backgroundColor: "#080B14",
      }}
    >
      {/* ── Sidebar ── */}
      <div
        style={{
          width: "220px",
          flexShrink: 0,
          backgroundColor: "#0a0d17",
          borderRight: "1px solid rgba(255,255,255,0.06)",
          display: "flex",
          flexDirection: "column",
          padding: "20px 12px",
          gap: "6px",
        }}
      >
        {/* Back button */}
        <button
          onClick={onBack}
          style={{
            display: "flex",
            alignItems: "center",
            gap: "8px",
            backgroundColor: "transparent",
            border: "none",
            color: "#475569",
            cursor: "pointer",
            padding: "8px",
            borderRadius: "8px",
            fontSize: "13px",
            fontFamily: "system-ui, sans-serif",
            marginBottom: "16px",
            transition: "color 0.2s",
          }}
          onMouseEnter={(e) => (e.currentTarget.style.color = "#94a3b8")}
          onMouseLeave={(e) => (e.currentTarget.style.color = "#475569")}
        >
          ← Home
        </button>

        {/* Logo */}
        <div style={{ paddingLeft: "8px", marginBottom: "20px" }}>
          <div
            style={{
              fontSize: "11px",
              color: "#6366f1",
              fontFamily: "monospace",
              letterSpacing: "0.1em",
              marginBottom: "2px",
            }}
          >
            AI CONTENT STUDIO
          </div>
          <div
            style={{
              color: "#1e293b",
              fontSize: "11px",
              fontFamily: "monospace",
            }}
          >
            SELECT AGENT
          </div>
        </div>

        {/* Agent buttons */}
        {AGENTS.map((agent) => {
          const isActive = activeAgent === agent.id;
          return (
            <button
              key={agent.id}
              onClick={() => onSwitch(agent.id)}
              onMouseEnter={() => setHovered(agent.id)}
              onMouseLeave={() => setHovered(null)}
              style={{
                display: "flex",
                flexDirection: "column",
                alignItems: "flex-start",
                padding: "12px",
                borderRadius: "10px",
                border: isActive
                  ? "1px solid rgba(99,102,241,0.5)"
                  : "1px solid transparent",
                backgroundColor: isActive
                  ? "rgba(99,102,241,0.1)"
                  : hovered === agent.id
                    ? "rgba(255,255,255,0.03)"
                    : "transparent",
                cursor: "pointer",
                width: "100%",
                textAlign: "left",
                transition: "all 0.2s ease",
              }}
            >
              <span style={{ fontSize: "18px", marginBottom: "4px" }}>
                {agent.icon}
              </span>
              <span
                style={{
                  color: isActive ? "#a5b4fc" : "#64748b",
                  fontSize: "13px",
                  fontWeight: isActive ? "600" : "400",
                  fontFamily: "system-ui, sans-serif",
                  transition: "color 0.2s",
                }}
              >
                {agent.name}
              </span>
              <span
                style={{
                  color: "#1e293b",
                  fontSize: "11px",
                  fontFamily: "system-ui, sans-serif",
                }}
              >
                {agent.description.split(" ").slice(0, 4).join(" ")}...
              </span>
            </button>
          );
        })}
      </div>

      {/* ── Chat Area ── */}
      <div
        style={{
          flex: 1,
          overflow: "hidden",
          display: "flex",
          flexDirection: "column",
        }}
      >
        {/* Top bar */}
        <div
          style={{
            padding: "12px 20px",
            borderBottom: "1px solid rgba(255,255,255,0.06)",
            display: "flex",
            alignItems: "center",
            gap: "10px",
            backgroundColor: "#080B14",
          }}
        >
          <span style={{ fontSize: "18px" }}>{current?.icon}</span>
          <span
            style={{
              color: "#94a3b8",
              fontSize: "14px",
              fontFamily: "system-ui, sans-serif",
            }}
          >
            {current?.name}
          </span>
          <div
            style={{
              marginLeft: "8px",
              backgroundColor: "rgba(99,102,241,0.15)",
              color: "#6366f1",
              fontSize: "10px",
              fontFamily: "monospace",
              letterSpacing: "0.1em",
              padding: "2px 8px",
              borderRadius: "4px",
            }}
          >
            {current?.tag}
          </div>
        </div>

        {/* Thread */}
        <div style={{ flex: 1, overflow: "hidden" }}>
          <ThreadProvider>
            <StreamProvider>
              <ArtifactProvider>
                <Thread />
              </ArtifactProvider>
            </StreamProvider>
          </ThreadProvider>
        </div>
      </div>
    </div>
  );
}

// ─── Main Page ────────────────────────────────────────────────────────────────
export default function DemoPage(): React.ReactNode {
  const [assistantId, setAssistantId] = useQueryState("assistantId", {
    defaultValue: process.env.NEXT_PUBLIC_ASSISTANT_ID || "",
  });
  const [, setThreadId] = useQueryState("threadId");

  const [, setApiUrl] = useQueryState("apiUrl");

  const handleSelect = (id: string) => {
    setApiUrl(process.env.NEXT_PUBLIC_API_URL || "http://localhost:8100");
    setAssistantId(id);
    setThreadId(null);
  };

  const handleBack = () => {
    setAssistantId("");
    setThreadId(null);
  };

  const handleSwitch = (id: string) => {
    setAssistantId(id);
    setThreadId(null);
  };

  return (
    <React.Suspense
      fallback={<div style={{ background: "#080B14", height: "100vh" }} />}
    >
      <Toaster />
      {!assistantId ? (
        <WelcomeScreen onSelect={handleSelect} />
      ) : (
        <ChatLayout
          activeAgent={assistantId}
          onBack={handleBack}
          onSwitch={handleSwitch}
        />
      )}
    </React.Suspense>
  );
}
