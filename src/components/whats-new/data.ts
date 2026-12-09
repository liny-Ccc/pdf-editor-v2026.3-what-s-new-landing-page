export const links = {
  trial: "https://www.foxit.com/pdf-editor/",
  trialFallback: "https://www.foxit.com/pdf-editor/free-pdf/",
  cloud: "https://pdfonline.foxit.com/",
  // v2026.3 release notes page is not published yet; update this URL when it is.
  releaseNotes: "https://kb.foxit.com/hc/en-us/categories/360002104451",
  workspace: "https://www.foxit.com/ai/workspace/",
  agent: "https://www.foxit.com/ai/agent/",
  pdfAiAssistant: "https://www.foxit.com/ai/pdf-ai-assistant/",
  localAi: "https://www.foxit.com/ai/local-ai/",
  protectSign: "https://www.foxit.com/pdf-editor/protect-sign-pdf/",
  accessibility: "https://www.foxit.com/pdf-editor/accessibility/",
  byom: "https://www.foxit.com/ai/multi-model-support/",
  ocr: "https://www.foxit.com/pdf-editor/scan-to-pdf-ocr/",
  skills: "https://www.foxit.com/ai/skills/",
  mcp: "https://www.foxit.com/ai/mcp/",
  mathml: "https://www.foxit.com/ai/formula-recognition/",
};

export const foxitProtocol = "FoxitPDFEditor://";

export const platforms = ["Windows", "macOS", "Web", "Mobile"] as const;

export const assistantAnswer = [
  "Section 2 sets fees at a fixed monthly rate, invoiced on the first business day of each month.",
  "Payment is due within 30 days of the invoice date. Late amounts accrue interest at 1.5% per month.",
  "Expenses are reimbursed only with prior written approval.",
];

export const workspaceActions = [
  { label: "Build Webpage", icon: "web", fill: "#ffaa19" },
  { label: "Create Image", icon: "image", fill: "#0d6efd" },
  { label: "Create Slides", icon: "slides", fill: "#FF5F00" },
] as const;

export const summary = [
  {
    eyebrow: "AI Assistant",
    title: "Forms that fill themselves",
    body: "AI Assistant reads what each form field asks for and fills it in. You skip the repetitive data entry and finish forms faster.",
    icon: "assistant",
  },
  {
    eyebrow: "Workspace",
    title: "Work from one shared project",
    body: "Invite your team into a Workspace project and work from the same files and chats. You decide who can view, edit, or invite others.",
    icon: "workspace",
  },
  {
    eyebrow: "Editor",
    title: "See every issue in one report",
    body: "The Accessibility Checker lists all detected issues in a single report. You can plan and prioritize fixes without checking each category on its own.",
    icon: "editor",
  },
] as const;

export const workspacePoints = [
  { lead: "Agentic iterations", rest: "keep working until the output is finished, not drafted." },
  {
    lead: "Interactive Q&A and human-in-the-loop",
    rest: "keep you in the decisions that matter.",
  },
  {
    lead: "Shared projects",
    rest: "let your team work from the same files and chats, and owners decide who can view, edit, or invite others.",
  },
];

export const mcpTools = [
  "HubSpot",
  "Google Drive",
  "SharePoint",
  "Dropbox",
  "Box",
  "OneDrive",
] as const;

export const aecPoints = [
  {
    lead: "One report for detected issues.",
    rest: "Review every accessibility issue the checker finds in a single report, available on Windows.",
  },
  {
    lead: "Improved native accessibility",
    rest: "makes PDF Editor easier to use with assistive technologies, so people with disabilities can complete PDF tasks more easily.",
  },
  {
    lead: "Updated VPAT 2.5 documentation",
    rest: "gives procurement teams current accessibility conformance information for PDF Editor on Windows, Mac, Cloud, and Mobile.",
  },
  {
    lead: "Stronger evidence for public-sector reviews.",
    rest: "The updated VPAT and issue reporting support accessibility evaluations under Section 508 and EN 301 549.",
  },
];

export const mathmlPoints = [
  {
    lead: "Automatic sensitivity labeling",
    rest: "on Windows applies Microsoft Purview labels to PDFs based on your policies.",
  },
  {
    lead: "Label-based Outlook controls",
    rest: "on Windows block emails labeled Confidential or Sensitive from conversion to PDF.",
  },
  {
    lead: "My Apps visibility control",
    rest: "lets you choose which Foxit products each user sees.",
  },
  {
    lead: "Central update control",
    rest: "on Windows manages software updates through the Foxit Customization Wizard and Group Policy.",
  },
  {
    lead: "AI feature control",
    rest: "lets you hide the AI tab or turn AI Assistant and Workspace on or off separately.",
  },
];

export const ctaList = [
  "AI form filling, AI Search, and editing through chat",
  "Voice input and on-device translation with Local AI",
  "Shared Workspace projects with owner-set permissions",
  "One accessibility report and updated VPAT 2.5 documentation",
  "Automatic Purview labeling and central admin controls",
];
