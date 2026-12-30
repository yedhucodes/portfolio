type Work = { id: string; title: string; description: string; tags: string[] };
type App = Work & { repo: string; platform: string; detail: string };
export const apps: App[] = [
  {
    id: "layam",
    title: "LAYAM",
    platform: "Desktop media player",
    repo: "LAYAM",
    description:
      "I built a player for lossless music, streams and video. A ten-band equalizer lets you tune the sound.",
    detail:
      "The React interface runs inside Tauri v2 with a Rust backend. The player supports device sync and Ambilight for video.",
    tags: ["React", "TypeScript", "Rust", "Tauri v2"],
  },
  {
    id: "databridge",
    title: "DataBridge",
    platform: "Windows utility",
    repo: "RUST_DATABASE_CONVERTER",
    description:
      "Inspect a database, preview its rows and export just the tables you need to CSV or Excel.",
    detail:
      "I paired a WPF interface with Rust. You can queue several database files for conversion and check sample rows before exporting.",
    tags: ["Rust", "WPF", "SQLite"],
  },
  {
    id: "expenses",
    title: "Expense Tracker",
    platform: "Android app",
    repo: "expense_tracker-",
    description:
      "Track spending and budgets on your phone, even when you’re offline.",
    detail:
      "Room stores transactions locally. I use whole cents or paise for calculations to avoid floating-point rounding errors.",
    tags: ["Android", "Kotlin", "Room"],
  },
];
export const completed: Work[] = [
  {
    id: "pos",
    title: "POS Automation System",
    description:
      "A sale updates stock, prints a receipt and feeds the store’s reporting dashboard.",
    tags: ["Flutter", "Flask", "SQLite"],
  },
  {
    id: "whatsapp",
    title: "WhatsApp Workflow Engine",
    description:
      "Routes incoming WhatsApp messages, processes orders and connects customer records to a CRM.",
    tags: ["n8n", "Python", "MongoDB", "WhatsApp API"],
  },
  {
    id: "ai-tools",
    title: "AI Automation Tools Suite",
    description:
      "I built tools to extract invoice details, track customer sentiment and schedule appointments.",
    tags: ["GPT-4", "Python", "FastAPI", "React"],
  },
];
