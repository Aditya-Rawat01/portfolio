import { projects } from "@/content/projects";

export type ShowcaseProject = {
  id: string;
  title: string;
  description: string;
  highlights: string[];
  stack: string[];
  image: string;
  imageAlt: string;
  demoUrl?: string;
  repoUrl?: string;
};

const [koalaRecord, echoRecord, agentRecord] = projects;
const stackFrom = (record: typeof koalaRecord) => (record.tag ?? "").split(",").slice(0, 6).map((item) => item.trim());

export const showcaseProjects: ShowcaseProject[] = [
  {
    id: "capsly",
    title: "Capsly",
    description:
      "Subtitles that look designed, not defaulted. A browser-based editor for generating transcripts, styling and animating captions, previewing overlays, and exporting MP4s with subtitles burned in.",
    highlights: [
      "Signed Cloudflare R2 uploads with server-side object verification",
      "Deepgram Nova-3 transcription, ASS subtitle generation, and FFmpeg rendering",
      "Free beta: 15 transcription minutes per month; uploads up to 300 MB",
    ],
    stack: ["Next.js", "TypeScript", "Deepgram", "Cloudflare R2", "FFmpeg"],
    image: "/capsly.png",
    imageAlt: "Capsly landing page showing its subtitle design workflow",
    demoUrl: "https://capsly.site",
  },
  {
    id: "koala",
    title: "Koala",
    description:
      "A self-hosted observability tool for monitoring HTTP, HTTPS, and WebSocket endpoints.",
    highlights: [
      "Streams live updates with Server-Sent Events",
      "Aggregates rolling metrics and detects endpoint failures",
      "Sends alerts over SMTP",
    ],
    stack: stackFrom(koalaRecord),
    image: koalaRecord.image,
    imageAlt: "Koala self-hosted observability dashboard",
    repoUrl: koalaRecord.repoUrl,
  },
  {
    id: "echo",
    title: "Echo",
    description:
      "A weekly tech news pipeline that collects stories and ranks them by semantic similarity.",
    highlights: [
      "Collects and classifies stories from RSS feeds",
      "Deduplicates and ranks stories with vector similarity search",
      "Adds semantic enrichment to the weekly review",
    ],
    stack: stackFrom(echoRecord),
    image: echoRecord.image,
    imageAlt: "Echo weekly technology news interface",
    demoUrl: echoRecord.liveUrl,
    repoUrl: echoRecord.repoUrl,
  },
  {
    id: "vrosin-agent",
    title: "Vrosin / Next.js Agent",
    description:
      "A Python orchestrator and worker framework for carrying out development tasks in Next.js projects.",
    highlights: [
      "Runs autonomous tasks with context compaction",
      "Supports multiple LLM providers",
      "Persistent CLI for longer development sessions",
    ],
    stack: stackFrom(agentRecord),
    image: agentRecord.image,
    imageAlt: "Next.js Agent project interface",
    repoUrl: agentRecord.repoUrl,
  },
];

