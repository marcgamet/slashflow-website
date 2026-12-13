"use client";

import { useEffect, useRef, useState } from "react";

type Message = {
  kind: "user" | "agent" | "detail" | "success" | "time";
  text: string;
};

type Scene = {
  title: string;
  subtitle: string;
  messages: Message[];
};

const scenes: Scene[] = [
  {
    title: "Interact",
    subtitle: "Work with AI.",
    messages: [
      {
        kind: "user",
        text: "Which products are at risk of running out of stock next week?"
      },
      {
        kind: "agent",
        text: "I've identified 3 products at risk of stockout."
      },
      {
        kind: "detail",
        text: "SKU-1042 · 2 days remaining\nSKU-2085 · 4 days remaining\nSKU-3016 · 6 days remaining"
      },
      {
        kind: "user",
        text: "Recommend replenishment quantities."
      },
      {
        kind: "agent",
        text: "Based on forecasted demand, lead times and safety stock, I recommend:"
      },
      {
        kind: "detail",
        text: "SKU-1042 · 350 units\nSKU-2085 · 220 units\nSKU-3016 · 180 units"
      },
      {
        kind: "agent",
        text: "Prioritise SKU-1042 to avoid an imminent stockout."
      }
    ]
  },
  {
    title: "Delegate",
    subtitle: "Let AI work for you.",
    messages: [
      {
        kind: "user",
        text: "Monitor inventory every morning and alert me about stockout risks."
      },
      {
        kind: "agent",
        text: "I'll monitor inventory and incoming orders daily."
      },
      {
        kind: "success",
        text: "✓ Daily inventory monitoring activated\nEvery morning at 8:00 AM"
      },
      {
        kind: "time",
        text: "The next morning · 8:00 AM"
      },
      {
        kind: "agent",
        text: "Stockout risk detected. SKU-1042 needs replenishment of 350 units."
      }
    ]
  },
  {
    title: "Assign",
    subtitle: "Make AI work your way.",
    messages: [
      {
        kind: "user",
        text: "Take responsibility for preventing stockouts. Follow our procurement policies and request approval for purchases above $5,000."
      },
      {
        kind: "agent",
        text: "I'll coordinate replenishment, stock transfers and procurement."
      },
      {
        kind: "time",
        text: "Later that day"
      },
      {
        kind: "success",
        text: "✓ Stockout risk identified\n✓ Warehouse stock checked\n✓ Stock transfer arranged\n✓ Purchase order prepared"
      },
      {
        kind: "detail",
        text: "Purchase order · $6,240\nAwaiting your approval"
      }
    ]
  }
];

const INTRO = 2200;
const HOLD = 3000;

function messageTiming(message: Message) {
  const wait = message.kind === "agent" ? 500 : 150;
  const typing =
    message.kind === "user"
      ? message.text.length * 20
      : message.kind === "agent"
        ? message.text.length * 25
        : Math.min(message.text.length * 15, 1400);

  return { wait, typing, total: wait + typing + 800 };
}

const durations = scenes.map(
  scene =>
    INTRO +
    scene.messages.reduce(
      (sum, message) => sum + messageTiming(message).total,
      0
    ) +
    HOLD
);

const LOOP = durations.reduce((sum, duration) => sum + duration, 0);

export default function AgentConversation() {
  const [elapsed, setElapsed] = useState(0);
  const [paused, setPaused] = useState(false);
  const chatRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (paused) return;

    const timer = window.setInterval(() => {
      setElapsed(value => (value + 25) % LOOP);
    }, 25);

    return () => window.clearInterval(timer);
  }, [paused]);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPaused(true);
    }
  }, []);

  let sceneIndex = 0;
  let localTime = elapsed;

  while (
    sceneIndex < scenes.length - 1 &&
    localTime >= durations[sceneIndex]
  ) {
    localTime -= durations[sceneIndex];
    sceneIndex++;
  }

  const scene = scenes[sceneIndex];
  const showTitle = localTime < INTRO;

  let offset = INTRO;

  const messages = scene.messages.map((message, index) => {
    const timing = messageTiming(message);
    const local = localTime - offset;

    offset += timing.total;

    const count = Math.max(
      0,
      Math.min(
        message.text.length,
        Math.floor(
          ((local - timing.wait) / timing.typing) *
          message.text.length
        )
      )
    );

    return {
      ...message,
      index,
      visible: local >= 0,
      thinking:
        message.kind === "agent" &&
        local >= 0 &&
        local < timing.wait,
      typing:
        local >= timing.wait &&
        count < message.text.length,
      content: message.text.slice(0, count)
    };
  });

  useEffect(() => {
    if (chatRef.current) {
      chatRef.current.scrollTop = chatRef.current.scrollHeight;
    }
  }, [elapsed]);

  return (
    <div className="agent-conversation-demo">

      <button
        type="button"
        className="acd-pause"
        onClick={() => setPaused(value => !value)}
        aria-label={paused ? "Resume animation" : "Pause animation"}
      >
        {paused ? "▶" : "Ⅱ"}
      </button>

      {showTitle ? (
        <div className="acd-intro" key={`intro-${sceneIndex}`}>
          <div className="acd-step">
            0{sceneIndex + 1} / 03
          </div>
          <div className="acd-title">{scene.title}</div>
          <div className="acd-subtitle">{scene.subtitle}</div>
        </div>
      ) : (
        <div className="acd-window" key={`chat-${sceneIndex}`}>

          <div className="acd-header">
            <div className="acd-agent-face">
              <img src="/iris.png" alt="Agent Iris" />
            </div>

            <div>
              <div className="acd-agent-name">Agent Iris</div>
              <div className="acd-agent-mode">Inventory</div>
            </div>

            <div className="acd-online">● Online</div>
          </div>

          <div className="acd-messages" ref={chatRef}>
            {messages.filter(message => message.visible).map(message => (
              <div
                key={message.index}
                className={`acd-message acd-${message.kind}`}
              >
                {message.thinking ? (
                  <div className="acd-thinking">
                    <span />
                    <span />
                    <span />
                  </div>
                ) : (
                  <>
                    {message.content}
                    {message.typing &&
                      (message.kind === "user" ||
                       message.kind === "agent") && (
                        <span className="acd-cursor" />
                      )}
                  </>
                )}
              </div>
            ))}
          </div>

        </div>
      )}

      <div className="acd-progress">
        {scenes.map((item, index) => (
          <div className="acd-progress-track" key={item.title}>
            <div
              className="acd-progress-fill"
              style={{
                width: `${
                  index < sceneIndex
                    ? 100
                    : index === sceneIndex
                      ? localTime / durations[index] * 100
                      : 0
                }%`
              }}
            />
          </div>
        ))}
      </div>

    </div>
  );
}
