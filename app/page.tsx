"use client";
import { useState } from "react";

const sections = [
  {
    id: "week1",
    label: "Days 1–3",
    title: "Figma Mechanics",
    color: "#7C3AED",
    items: [
      {
        id: "f1",
        text: "Learn Frames vs Groups — always use Frames (they're divs)",
      },
      {
        id: "f2",
        text: "Master Auto Layout — it's just flexbox, you already know this",
      },
      {
        id: "f3",
        text: "Build a Button component with 3 variants (primary/secondary/ghost)",
      },
      {
        id: "f4",
        text: "Add sizes (sm/md/lg) and states (default/hover/disabled) to that button",
      },
      {
        id: "f5",
        text: "Create color styles: 1 brand, 1 neutral, 1 success, 1 error",
      },
      { id: "f6", text: "Create text styles: Display, Heading, Body, Caption" },
    ],
  },
  {
    id: "week2",
    label: "Days 4–7",
    title: "Copy First, Design Later",
    color: "#0EA5E9",
    items: [
      {
        id: "c1",
        text: "Pick a screen you love — login, dashboard card, pricing section",
      },
      { id: "c2", text: "Recreate it pixel-for-pixel using only Auto Layout" },
      {
        id: "c3",
        text: "Use 8px grid for all spacing (8, 16, 24, 32, 48, 64)",
      },
      { id: "c4", text: "Reverse-engineer 1 free Figma community UI kit" },
      {
        id: "c5",
        text: "Download shadcn/ui Figma file — map it to code you already know",
      },
    ],
  },
  {
    id: "week3",
    label: "Days 8–12",
    title: "Your First Original Screen",
    color: "#10B981",
    items: [
      {
        id: "o1",
        text: "Design one real screen from your actual Next.js project",
      },
      { id: "o2", text: "Start at 390px (mobile first)" },
      {
        id: "o3",
        text: "Steal color palette from Radix Colors or your Tailwind config",
      },
      {
        id: "o4",
        text: "Steal type scale from your existing project — don't invent one",
      },
      {
        id: "o5",
        text: "Check visual hierarchy: can you tell H1 from H2 from body instantly?",
      },
      { id: "o6", text: "Check alignment: every element snaps to an 8px grid" },
    ],
  },
  {
    id: "week4",
    label: "Days 13–17",
    title: "Build a Component Library",
    color: "#F59E0B",
    items: [
      { id: "l1", text: "Button (done from Day 2)" },
      { id: "l2", text: "Input field with label, placeholder, error state" },
      { id: "l3", text: "Badge / tag component" },
      { id: "l4", text: "Card with header, body, footer slots" },
      { id: "l5", text: "Modal shell (just the container, not the content)" },
      { id: "l6", text: "Navigation bar / header component" },
    ],
  },
  {
    id: "week5",
    label: "Days 18–21",
    title: "Ship 3 Screens",
    color: "#EF4444",
    items: [
      { id: "s1", text: "Design Screen 1 — drag from your component library" },
      {
        id: "s2",
        text: "Design Screen 2 — should take under 30 mins using components",
      },
      { id: "s3", text: "Design Screen 3 — full flow (mobile + desktop)" },
      { id: "s4", text: "Build each in Next.js immediately after designing" },
      { id: "s5", text: "Fix designs based on what you learned from building" },
    ],
  },
];

const designPrinciples = [
  {
    title: "Typography",
    icon: "Aa",
    color: "#7C3AED",
    rules: [
      {
        rule: "Font pairing",
        detail:
          "One display font (headings) + one readable font (body). Never more than 2 families.",
      },
      {
        rule: "Scale",
        detail:
          "Use a ratio: 12 / 14 / 16 / 20 / 24 / 32 / 48px. Never random sizes.",
      },
      {
        rule: "Line height",
        detail: "Body text: 1.5–1.6x. Headings: 1.1–1.2x. Never default 1x.",
      },
      {
        rule: "Weight contrast",
        detail:
          "Use 400 (body) and 600–700 (headings). Avoid 500 for headings — too weak.",
      },
      {
        rule: "Free pairings",
        detail:
          "Inter + Cal Sans. Geist + Geist Mono. DM Sans + DM Serif. Satoshi + anything.",
      },
    ],
  },
  {
    title: "Color",
    icon: "◉",
    color: "#0EA5E9",
    rules: [
      {
        rule: "60-30-10 rule",
        detail:
          "60% neutral (backgrounds), 30% secondary (surfaces/cards), 10% accent (CTAs, links).",
      },
      {
        rule: "Don't invent palettes",
        detail:
          "Use Radix Colors, Tailwind colors, or Shadcn. They're battle-tested.",
      },
      {
        rule: "Dark mode tip",
        detail:
          "Don't use pure black (#000). Use zinc-950 or slate-950. Softer on eyes.",
      },
      {
        rule: "Text contrast",
        detail:
          "Body text: 4.5:1 contrast min. Headings: 3:1. Check with coolors.co.",
      },
      {
        rule: "One accent color",
        detail:
          "Pick one brand color. Use its shades (100–900) for states. Don't use 5 different accents.",
      },
    ],
  },
  {
    title: "Alignment",
    icon: "⊞",
    color: "#10B981",
    rules: [
      {
        rule: "8pt grid",
        detail:
          "All spacing: 8, 16, 24, 32, 48, 64. Never 7px, 13px, or random values.",
      },
      {
        rule: "Left-align text",
        detail:
          "Left-align almost everything. Center only for hero headlines or cards.",
      },
      {
        rule: "Consistent padding",
        detail:
          "Pick one padding for cards (e.g. 24px) and stick to it everywhere.",
      },
      {
        rule: "Edge alignment",
        detail:
          "Elements at the same X must be exactly aligned. Use Figma's alignment tools.",
      },
      {
        rule: "Grouping (Gestalt)",
        detail:
          "Things that belong together should be closer to each other than to unrelated elements.",
      },
    ],
  },
  {
    title: "Hierarchy",
    icon: "≡",
    color: "#F59E0B",
    rules: [
      {
        rule: "The squint test",
        detail:
          "Squint at your design. The most important element should still be obvious.",
      },
      {
        rule: "Size > Weight > Color",
        detail:
          "Make important things bigger first. Then bolder. Then add color.",
      },
      {
        rule: "Limit heading levels",
        detail: "Max 3 heading sizes per screen. H1, H2, H3. That's it.",
      },
      {
        rule: "De-emphasize secondary info",
        detail:
          "Timestamps, labels, meta: use muted gray. Not everything needs equal weight.",
      },
      {
        rule: "One primary action",
        detail:
          "One big filled button per screen. Everything else is secondary or ghost.",
      },
    ],
  },
];

const resources = [
  {
    label: "Radix Colors",
    url: "https://www.radix-ui.com/colors",
    desc: "Best palette system",
  },
  {
    label: "Figma Community",
    url: "https://figma.com/community",
    desc: "Free UI kits to reverse engineer",
  },
  {
    label: "Mobbin",
    url: "https://mobbin.com",
    desc: "Real app screenshots for reference",
  },
  {
    label: "rauno.me",
    url: "https://rauno.me",
    desc: "Engineer-minded design inspiration",
  },
  {
    label: "shadcn/ui",
    url: "https://ui.shadcn.com",
    desc: "Components you already know in code",
  },
  {
    label: "Coolors contrast",
    url: "https://coolors.co/contrast-checker",
    desc: "Check color contrast fast",
  },
];

const people = [
  { handle: "@rauno", note: "Ex-Vercel, engineer-minded design" },
  { handle: "@nitishkmrk", note: "Notion designer, very systematic" },
  { handle: "@emilkowalski_", note: "Motion & interaction details" },
  { handle: "@joshwcomeau", note: "CSS for devs, spacing & layout" },
];

const exercises = [
  {
    week: "Week 1",
    title: "Figma Mechanics",
    color: "#7C3AED",
    tasks: [
      {
        name: "Button Component Challenge",
        duration: "30 mins",
        steps: [
          "Open Figma, create a button with Auto Layout",
          "Add variants: primary (filled), secondary (outlined), ghost (text only)",
          "Add sizes: sm (32px height), md (40px), lg (48px)",
          "Add states: default, hover (darken 10%), disabled (50% opacity)",
        ],
        test: "Can you change all button sizes by editing one property?",
      },
      {
        name: "Color System Setup",
        duration: "20 mins",
        steps: [
          "Go to Radix Colors, pick one accent (e.g., violet)",
          "Create color styles in Figma: violet-500, violet-600, neutral-50, neutral-900, success-500, error-500",
          "Apply them to your button variants",
        ],
        test: "Change your brand color in one place, does everything update?",
      },
    ],
  },
  {
    week: "Week 2",
    title: "Copy First",
    color: "#0EA5E9",
    tasks: [
      {
        name: "Pixel-Perfect Clone",
        duration: "1-2 hours",
        steps: [
          "Pick one card from Stripe's homepage or Linear's features page",
          "Recreate it exactly using Auto Layout",
          "Measure spacing with Figma's measurement tool (hold Option/Alt)",
        ],
        test: "Overlay your design on a screenshot at 50% opacity - does it match?",
      },
      {
        name: "Reverse Engineer shadcn/ui",
        duration: "45 mins",
        steps: [
          "Download the shadcn/ui Figma file",
          "Pick the Card component, inspect its structure",
          "Note: padding values, border radius, color tokens, text styles",
          "Recreate it from memory without looking",
        ],
        test: "Compare yours to the original - what did you forget?",
      },
    ],
  },
  {
    week: "Week 3",
    title: "First Original Screen",
    color: "#10B981",
    tasks: [
      {
        name: "Mobile-First Dashboard Card",
        duration: "1 hour",
        steps: [
          "Design a 'Recent Activity' card for your Next.js project at 390px width",
          "Use only these spacing values: 8, 16, 24px",
          "Use Tailwind's zinc palette: zinc-50, 100, 500, 900",
          "Include: icon, heading, 3 list items, timestamp",
        ],
        test: "Squint at it - is the heading obviously the most important?",
      },
      {
        name: "Typography Hierarchy Check",
        duration: "30 mins",
        steps: [
          "Take your card from previous exercise",
          "Apply this scale: H2 (20px/600), Body (14px/400), Caption (12px/500)",
          "Make timestamps zinc-500, heading zinc-900",
        ],
        test: "Remove all colors - can you still tell what's important by size/weight alone?",
      },
    ],
  },
  {
    week: "Week 4",
    title: "Component Library",
    color: "#F59E0B",
    tasks: [
      {
        name: "Input Field System",
        duration: "1 hour",
        steps: [
          "Create an input component with Auto Layout",
          "States: default, focused (add ring), error (red border + error text), disabled",
          "Include: label (12px, zinc-700), placeholder (14px, zinc-400), helper text",
        ],
        test: "Can you swap between states with variants?",
      },
      {
        name: "Card Composition",
        duration: "45 mins",
        steps: [
          "Build a card with 3 slots: header, body, footer",
          "Header: title + optional action button",
          "Body: flexible content area",
          "Footer: left-aligned meta + right-aligned CTA",
        ],
        test: "Can you swap content without breaking the layout?",
      },
    ],
  },
  {
    week: "Week 5",
    title: "Ship 3 Screens",
    color: "#EF4444",
    tasks: [
      {
        name: "Full Flow Design → Code",
        duration: "2-3 hours",
        steps: [
          "Design a login screen (mobile 390px + desktop 1440px)",
          "Use your components: Card, Input, Button",
          "Build it in Next.js immediately after",
        ],
        test: "What broke when you coded it? Fix the design.",
      },
      {
        name: "Design System Audit",
        duration: "30 mins",
        steps: [
          "List every color, font size, spacing value you used across all 3 screens",
          "If you see 17px or #3a7bd5 (random values), you broke the system",
          "Consolidate into tokens",
        ],
        test: "Can you describe your system in under 10 rules?",
      },
    ],
  },
];

export default function FigmaGuide() {
  const [checked, setChecked] = useState({});
  const [activeTab, setActiveTab] = useState("checklist");
  const [activePrinciple, setActivePrinciple] = useState(0);

  const toggle = (id: string) =>
    setChecked((prev: any) => ({ ...prev, [id]: !prev[id] }));

  const totalItems = sections.flatMap((s) => s.items).length;
  const doneItems = Object.values(checked).filter(Boolean).length;
  const pct = Math.round((doneItems / totalItems) * 100);

  const typeScale = [
    { size: "48px", use: "Hero / Display", weight: "800" },
    { size: "32px", use: "Page Title H1", weight: "700" },
    { size: "24px", use: "Section H2", weight: "600" },
    { size: "20px", use: "Card Title H3", weight: "600" },
    { size: "16px", use: "Body text", weight: "400" },
    { size: "14px", use: "Secondary text", weight: "400" },
    { size: "12px", use: "Labels / Captions", weight: "500" },
  ];

  return (
    <div
      style={{
        fontFamily: "system-ui, -apple-system, sans-serif",
        background: "#09090b",
        minHeight: "100vh",
        color: "#fafafa",
      }}
    >
      {/* Header */}
      <div
        style={{
          borderBottom: "1px solid #1f1f23",
          padding: "20px 24px",
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          flexWrap: "wrap",
          gap: 12,
        }}
      >
        <div>
          <div
            style={{
              fontSize: 10,
              letterSpacing: "0.12em",
              color: "#71717a",
              textTransform: "uppercase",
              marginBottom: 2,
            }}
          >
            Design Engineer Track
          </div>
          <h1 style={{ margin: 0, fontSize: 18, fontWeight: 700 }}>
            Figma Mastery — March 2026
          </h1>
        </div>
        <div style={{ display: "flex", alignItems: "center", gap: 12 }}>
          <div style={{ textAlign: "right" }}>
            <div style={{ fontSize: 24, fontWeight: 800, lineHeight: 1 }}>
              {pct}%
            </div>
            <div style={{ fontSize: 11, color: "#71717a" }}>
              {doneItems}/{totalItems} done
            </div>
          </div>
          <svg width="48" height="48" viewBox="0 0 48 48">
            <circle
              cx="24"
              cy="24"
              r="20"
              fill="none"
              stroke="#1f1f23"
              strokeWidth="4"
            />
            <circle
              cx="24"
              cy="24"
              r="20"
              fill="none"
              stroke="#7C3AED"
              strokeWidth="4"
              strokeDasharray={`${2 * Math.PI * 20}`}
              strokeDashoffset={`${2 * Math.PI * 20 * (1 - pct / 100)}`}
              strokeLinecap="round"
              style={{
                transform: "rotate(-90deg)",
                transformOrigin: "24px 24px",
                transition: "stroke-dashoffset 0.4s ease",
              }}
            />
          </svg>
        </div>
      </div>

      {/* Tabs */}
      <div
        style={{
          display: "flex",
          gap: 0,
          borderBottom: "1px solid #1f1f23",
          padding: "0 24px",
        }}
      >
        {["checklist", "exercises", "design 101", "resources"].map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveTab(tab)}
            style={{
              background: "none",
              border: "none",
              borderBottom:
                activeTab === tab
                  ? "2px solid #7C3AED"
                  : "2px solid transparent",
              cursor: "pointer",
              padding: "12px 16px",
              fontSize: 13,
              fontWeight: 500,
              color: activeTab === tab ? "#fafafa" : "#71717a",
              marginBottom: -1,
              textTransform: "capitalize",
              transition: "color 0.15s",
            }}
          >
            {tab}
          </button>
        ))}
      </div>

      <div style={{ padding: "20px 24px", maxWidth: 720, margin: "0 auto" }}>
        {/* EXERCISES */}
        {activeTab === "exercises" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
            <div
              style={{
                background: "#111113",
                border: "1px solid #7C3AED30",
                borderRadius: 10,
                padding: "16px 20px",
                marginBottom: 8,
              }}
            >
              <div style={{ fontSize: 13, color: "#a78bfa", lineHeight: 1.6 }}>
                <strong>Apply what you learn instantly.</strong> Each exercise
                reinforces the concepts from that week. Start with Week 1,
                Exercise 1 today.
              </div>
            </div>

            {exercises.map((ex, idx) => (
              <div
                key={idx}
                style={{
                  background: "#111113",
                  border: "1px solid #1f1f23",
                  borderRadius: 10,
                  overflow: "hidden",
                }}
              >
                <div
                  style={{
                    padding: "14px 18px",
                    borderBottom: "1px solid #1f1f23",
                    background: ex.color + "10",
                  }}
                >
                  <div
                    style={{ display: "flex", alignItems: "center", gap: 10 }}
                  >
                    <span
                      style={{
                        fontSize: 10,
                        fontWeight: 600,
                        letterSpacing: "0.08em",
                        color: ex.color,
                        background: ex.color + "20",
                        padding: "3px 8px",
                        borderRadius: 4,
                      }}
                    >
                      {ex.week}
                    </span>
                    <span style={{ fontSize: 14, fontWeight: 600 }}>
                      {ex.title}
                    </span>
                  </div>
                </div>

                {ex.tasks.map((task, taskIdx) => (
                  <div
                    key={taskIdx}
                    style={{
                      padding: "18px 20px",
                      borderBottom:
                        taskIdx < ex.tasks.length - 1
                          ? "1px solid #1f1f23"
                          : "none",
                    }}
                  >
                    <div
                      style={{
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "space-between",
                        marginBottom: 12,
                      }}
                    >
                      <div style={{ fontSize: 14, fontWeight: 600 }}>
                        Exercise {idx * 2 + taskIdx + 1}: {task.name}
                      </div>
                      <span
                        style={{
                          fontSize: 11,
                          color: "#71717a",
                          background: "#1f1f23",
                          padding: "3px 8px",
                          borderRadius: 4,
                        }}
                      >
                        {task.duration}
                      </span>
                    </div>

                    <div style={{ marginBottom: 12 }}>
                      {task.steps.map((step, stepIdx) => (
                        <div
                          key={stepIdx}
                          style={{
                            display: "flex",
                            gap: 10,
                            marginBottom: 8,
                            alignItems: "flex-start",
                          }}
                        >
                          <span
                            style={{
                              fontSize: 11,
                              color: ex.color,
                              fontWeight: 600,
                              minWidth: 18,
                              marginTop: 2,
                            }}
                          >
                            {stepIdx + 1}.
                          </span>
                          <span
                            style={{
                              fontSize: 13,
                              color: "#d4d4d8",
                              lineHeight: 1.5,
                            }}
                          >
                            {step}
                          </span>
                        </div>
                      ))}
                    </div>

                    <div
                      style={{
                        background: "#0a0a0b",
                        border: "1px solid #1f1f23",
                        borderRadius: 6,
                        padding: "10px 12px",
                        display: "flex",
                        gap: 8,
                        alignItems: "flex-start",
                      }}
                    >
                      <span style={{ fontSize: 12, color: ex.color }}>✓</span>
                      <div>
                        <div
                          style={{
                            fontSize: 11,
                            color: "#71717a",
                            marginBottom: 2,
                            fontWeight: 600,
                          }}
                        >
                          TEST
                        </div>
                        <div style={{ fontSize: 12, color: "#a1a1aa" }}>
                          {task.test}
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            ))}

            <div
              style={{
                background: "#111113",
                border: "1px solid #10B98130",
                borderRadius: 10,
                padding: "18px 20px",
                marginTop: 8,
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#10B981",
                  marginBottom: 10,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                💡 Pro Tips
              </div>
              <div
                style={{ display: "flex", flexDirection: "column", gap: 10 }}
              >
                <div
                  style={{ fontSize: 13, color: "#d4d4d8", lineHeight: 1.6 }}
                >
                  <strong style={{ color: "#fafafa" }}>Start today:</strong> Do
                  Exercise 1 (Button Component) right now. It takes 30 minutes
                  and unlocks everything else.
                </div>
                <div
                  style={{ fontSize: 13, color: "#d4d4d8", lineHeight: 1.6 }}
                >
                  <strong style={{ color: "#fafafa" }}>
                    Build immediately:
                  </strong>{" "}
                  After designing each component, code it in Next.js. You'll
                  catch design mistakes faster.
                </div>
                <div
                  style={{ fontSize: 13, color: "#d4d4d8", lineHeight: 1.6 }}
                >
                  <strong style={{ color: "#fafafa" }}>Track progress:</strong>{" "}
                  Use the checklist tab to mark off items as you complete
                  exercises.
                </div>
              </div>
            </div>
          </div>
        )}

        {/* CHECKLIST */}
        {activeTab === "checklist" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
            {sections.map((section: any) => {
              const done = section.items.filter(
                (i: any) => checked[i.id as keyof typeof checked],
              ).length;
              const allDone = done === section.items.length;
              return (
                <div
                  key={section.id}
                  style={{
                    background: "#111113",
                    border: `1px solid ${allDone ? section.color + "40" : "#1f1f23"}`,
                    borderRadius: 10,
                    overflow: "hidden",
                    transition: "border-color 0.3s",
                  }}
                >
                  <div
                    style={{
                      padding: "14px 18px",
                      borderBottom: "1px solid #1f1f23",
                      display: "flex",
                      alignItems: "center",
                      justifyContent: "space-between",
                    }}
                  >
                    <div
                      style={{ display: "flex", alignItems: "center", gap: 10 }}
                    >
                      <span
                        style={{
                          fontSize: 10,
                          fontWeight: 600,
                          letterSpacing: "0.08em",
                          color: section.color,
                          background: section.color + "20",
                          padding: "3px 8px",
                          borderRadius: 4,
                        }}
                      >
                        {section.label}
                      </span>
                      <span style={{ fontSize: 14, fontWeight: 600 }}>
                        {section.title}
                      </span>
                    </div>
                    <span
                      style={{
                        fontSize: 12,
                        color: allDone ? section.color : "#71717a",
                        fontWeight: allDone ? 600 : 400,
                      }}
                    >
                      {done}/{section.items.length}
                    </span>
                  </div>
                  {section.items.map((item: any) => (
                    <div
                      key={item.id}
                      onClick={() => toggle(item.id)}
                      style={{
                        display: "flex",
                        alignItems: "flex-start",
                        gap: 12,
                        padding: "10px 18px",
                        cursor: "pointer",
                        borderBottom: "1px solid #1a1a1f",
                      }}
                      onMouseEnter={(e) =>
                        (e.currentTarget.style.background = "#ffffff06")
                      }
                      onMouseLeave={(e) =>
                        (e.currentTarget.style.background = "transparent")
                      }
                    >
                      <div
                        style={{
                          width: 16,
                          height: 16,
                          borderRadius: 4,
                          border: checked[item.id as keyof typeof checked]
                            ? "none"
                            : "2px solid #3f3f46",
                          background: checked[item.id as keyof typeof checked]
                            ? section.color
                            : "transparent",
                          display: "flex",
                          alignItems: "center",
                          justifyContent: "center",
                          flexShrink: 0,
                          marginTop: 2,
                          transition: "all 0.15s",
                        }}
                      >
                        {checked[item.id as keyof typeof checked] && (
                          <svg
                            width="9"
                            height="7"
                            viewBox="0 0 9 7"
                            fill="none"
                          >
                            <path
                              d="M1 3.5L3 5.5L8 1"
                              stroke="white"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            />
                          </svg>
                        )}
                      </div>
                      <span
                        style={{
                          fontSize: 13,
                          color: checked[item.id as keyof typeof checked]
                            ? "#52525b"
                            : "#d4d4d8",
                          lineHeight: 1.5,
                          textDecoration: checked[
                            item.id as keyof typeof checked
                          ]
                            ? "line-through"
                            : "none",
                          transition: "all 0.15s",
                        }}
                      >
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>
              );
            })}
          </div>
        )}

        {/* DESIGN 101 */}
        {activeTab === "design 101" && (
          <div>
            <div
              style={{
                display: "flex",
                gap: 8,
                marginBottom: 20,
                flexWrap: "wrap",
              }}
            >
              {designPrinciples.map((p, i) => (
                <button
                  key={i}
                  onClick={() => setActivePrinciple(i)}
                  style={{
                    background:
                      activePrinciple === i ? p.color + "20" : "#111113",
                    border: `1px solid ${activePrinciple === i ? p.color : "#1f1f23"}`,
                    borderRadius: 8,
                    padding: "7px 14px",
                    cursor: "pointer",
                    fontSize: 13,
                    fontWeight: 500,
                    color: activePrinciple === i ? p.color : "#71717a",
                    transition: "all 0.15s",
                  }}
                >
                  {p.icon} {p.title}
                </button>
              ))}
            </div>

            {(() => {
              const p = designPrinciples[activePrinciple];
              return (
                <div
                  style={{
                    background: "#111113",
                    border: "1px solid #1f1f23",
                    borderRadius: 10,
                    marginBottom: 16,
                  }}
                >
                  <div
                    style={{
                      padding: "16px 20px",
                      borderBottom: "1px solid #1f1f23",
                      display: "flex",
                      alignItems: "center",
                      gap: 10,
                    }}
                  >
                    <div
                      style={{
                        width: 36,
                        height: 36,
                        borderRadius: 8,
                        background: p.color + "20",
                        display: "flex",
                        alignItems: "center",
                        justifyContent: "center",
                        fontSize: 16,
                        color: p.color,
                      }}
                    >
                      {p.icon}
                    </div>
                    <div>
                      <div style={{ fontSize: 15, fontWeight: 700 }}>
                        {p.title}
                      </div>
                      <div style={{ fontSize: 11, color: "#71717a" }}>
                        Rules to internalize
                      </div>
                    </div>
                  </div>
                  {p.rules.map((r, i) => (
                    <div
                      key={i}
                      style={{
                        padding: "14px 20px",
                        borderBottom:
                          i < p.rules.length - 1 ? "1px solid #1f1f23" : "none",
                        display: "flex",
                        gap: 14,
                      }}
                    >
                      <div
                        style={{
                          width: 5,
                          height: 5,
                          borderRadius: "50%",
                          background: p.color,
                          flexShrink: 0,
                          marginTop: 8,
                        }}
                      />
                      <div>
                        <div
                          style={{
                            fontSize: 13,
                            fontWeight: 600,
                            marginBottom: 3,
                          }}
                        >
                          {r.rule}
                        </div>
                        <div
                          style={{
                            fontSize: 12.5,
                            color: "#a1a1aa",
                            lineHeight: 1.6,
                          }}
                        >
                          {r.detail}
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              );
            })()}

            {/* Type scale */}
            <div
              style={{
                background: "#111113",
                border: "1px solid #1f1f23",
                borderRadius: 10,
                padding: "18px 20px",
                marginBottom: 16,
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#71717a",
                  marginBottom: 14,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                Type Scale
              </div>
              {typeScale.map((t) => (
                <div
                  key={t.size}
                  style={{
                    display: "flex",
                    alignItems: "center",
                    gap: 12,
                    padding: "5px 0",
                  }}
                >
                  <span
                    style={{
                      fontSize: 10,
                      color: "#7C3AED",
                      fontFamily: "monospace",
                      minWidth: 32,
                    }}
                  >
                    {t.size}
                  </span>
                  <span
                    style={{
                      fontSize: 10,
                      color: "#3f3f46",
                      fontFamily: "monospace",
                      minWidth: 36,
                    }}
                  >
                    fw{t.weight}
                  </span>
                  <span style={{ fontSize: 12, color: "#a1a1aa" }}>
                    {t.use}
                  </span>
                </div>
              ))}
            </div>

            {/* Spacing grid */}
            <div
              style={{
                background: "#111113",
                border: "1px solid #1f1f23",
                borderRadius: 10,
                padding: "18px 20px",
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#71717a",
                  marginBottom: 14,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                8pt Spacing Grid
              </div>
              <div
                style={{
                  display: "flex",
                  gap: 8,
                  flexWrap: "wrap",
                  alignItems: "flex-end",
                }}
              >
                {[4, 8, 12, 16, 24, 32, 48, 64].map((n) => (
                  <div
                    key={n}
                    style={{
                      display: "flex",
                      flexDirection: "column",
                      alignItems: "center",
                      gap: 4,
                    }}
                  >
                    <div
                      style={{
                        width: Math.min(n * 0.6, 44),
                        height: Math.min(n * 0.6, 44),
                        background: "#7C3AED25",
                        border: "1px solid #7C3AED50",
                        borderRadius: 3,
                      }}
                    />
                    <span style={{ fontSize: 10, color: "#71717a" }}>{n}</span>
                  </div>
                ))}
              </div>
              <div style={{ marginTop: 10, fontSize: 11, color: "#3f3f46" }}>
                All spacing = multiples of 4. Prefer multiples of 8 for major
                gaps.
              </div>
            </div>
          </div>
        )}

        {/* RESOURCES */}
        {activeTab === "resources" && (
          <div style={{ display: "flex", flexDirection: "column", gap: 8 }}>
            <div style={{ fontSize: 12, color: "#71717a", marginBottom: 8 }}>
              Bookmark these. That's it.
            </div>
            {resources.map((r) => (
              <a
                key={r.label}
                href={r.url}
                target="_blank"
                rel="noopener noreferrer"
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  background: "#111113",
                  border: "1px solid #1f1f23",
                  borderRadius: 10,
                  padding: "14px 18px",
                  textDecoration: "none",
                  transition: "border-color 0.15s",
                }}
                onMouseEnter={(e) =>
                  (e.currentTarget.style.borderColor = "#3f3f46")
                }
                onMouseLeave={(e) =>
                  (e.currentTarget.style.borderColor = "#1f1f23")
                }
              >
                <div>
                  <div
                    style={{
                      fontSize: 14,
                      fontWeight: 600,
                      color: "#fafafa",
                      marginBottom: 2,
                    }}
                  >
                    {r.label}
                  </div>
                  <div style={{ fontSize: 12, color: "#71717a" }}>{r.desc}</div>
                </div>
                <svg width="14" height="14" fill="none" viewBox="0 0 14 14">
                  <path
                    d="M3 11L11 3M11 3H5M11 3v6"
                    stroke="#52525b"
                    strokeWidth="1.5"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  />
                </svg>
              </a>
            ))}

            <div
              style={{
                marginTop: 8,
                background: "#111113",
                border: "1px solid #7C3AED30",
                borderRadius: 10,
                padding: "18px 20px",
              }}
            >
              <div
                style={{
                  fontSize: 12,
                  fontWeight: 600,
                  color: "#7C3AED",
                  marginBottom: 12,
                  textTransform: "uppercase",
                  letterSpacing: "0.08em",
                }}
              >
                Follow on X / Twitter
              </div>
              {people.map((p, i) => (
                <div
                  key={p.handle}
                  style={{
                    display: "flex",
                    justifyContent: "space-between",
                    alignItems: "center",
                    padding: "9px 0",
                    borderBottom:
                      i < people.length - 1 ? "1px solid #1f1f23" : "none",
                  }}
                >
                  <span
                    style={{ fontSize: 13, fontWeight: 600, color: "#a78bfa" }}
                  >
                    {p.handle}
                  </span>
                  <span style={{ fontSize: 12, color: "#71717a" }}>
                    {p.note}
                  </span>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
