import {
  RagDiagram,
  AgentDiagram,
  VoiceDiagram,
  McpDiagram,
  BenchDiagram,
} from "../components/diagrams";

// Canonical chapter order — single source of truth for the homepage list,
// the case-study prev/next navigation, and status labels.
//
// Ordered as a narrative rather than by status: retrieval foundation ->
// multi-agent orchestration -> tools agents use -> the real-time frontier
// piece (still in progress) -> closing on evaluation, which ties back to
// the site's whole ethos of measuring rather than guessing.
export const chapters = [
  {
    slug: "rag-app",
    title: "Retrieval you can trust",
    desc: "A hybrid-retrieval RAG pipeline with automated evaluation (Pinecone, LangChain, Cohere, RAGAS).",
    status: "live",
    Diagram: RagDiagram,
  },
  {
    slug: "research-agent",
    title: "Agents that coordinate",
    desc: "A supervisor + sub-agent research system that turns a company name into a structured report (LangGraph).",
    status: "live",
    Diagram: AgentDiagram,
  },
  {
    slug: "mcp",
    title: "Tools an agent can actually use",
    desc: "A multi-server MCP toolkit (real weather API, sandboxed filesystem server), built up in phases toward production-grade practices.",
    status: "in-progress",
    Diagram: McpDiagram,
  },
  {
    slug: "voice-assistant",
    title: "AI that talks back, in real time",
    desc: "A real-time voice assistant, built increment by increment — currently a working local-LLM text loop, with Deepgram and ElevenLabs next.",
    status: "in-progress",
    Diagram: VoiceDiagram,
  },
  {
    slug: "local-slm-benchmark",
    title: "Measuring, not guessing",
    desc: "A benchmarking framework comparing local small language models on speed and output quality.",
    status: "live",
    Diagram: BenchDiagram,
  },
];

export function statusLabel(status) {
  return status === "in-progress" ? "In progress" : "Live";
}
