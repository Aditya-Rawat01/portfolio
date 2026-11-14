import type { ProjectRecord } from "@/types/content";

export const projects: ProjectRecord[] = [
  {
    title: "Koala: Self-Hosted Observability Tool",
    description:
      "A self-hosted observability tool for monitoring HTTP, HTTPS, and WebSocket endpoints.",
    image: "/koala.png",
    liveUrl: "https://res.cloudinary.com/dlvcibxgx/video/upload/v1771911996/output_rv727w.mp4",
    repoUrl: "https://github.com/Aditya-Rawat01/koala-self-deployed",
    tag: "NODE.JS, EXPRESS, REACT, TYPESCRIPT, SQLITE, DOCKER, SSE",
  },
  {
    title: "Echo: Weekly Tech News",
    description:
      "A weekly tech news pipeline that collects, classifies, deduplicates, and ranks stories using vector similarity search.",
    image: "/echo.png",
    liveUrl: "https://echo.ardev.in/",
    repoUrl: "https://github.com/Aditya-Rawat01/weekly-tech-review-pipeline",
    tag: "TYPESCRIPT, NEXT.JS, PRISMA, POSTGRES, PGVECTOR, GROQ, JINA",
  },
  {
    title: "NextJs Agent: Agent harness for nextjs projects",
    description:
      "A Python orchestrator and worker framework for autonomous development tasks in Next.js projects.",
    image: "/next-agent.png",
    liveUrl: "https://res.cloudinary.com/dlvcibxgx/video/upload/v1771911996/output_rv727w.mp4",
    repoUrl: "https://github.com/aditya-devlabs/An-Agent-Journey/tree/main/next-agent",
    tag: "PYTHON, PYDANTIC, OPEN AI SDK, CLICK, RICH, TIKTOKEN",
  },
]; 

