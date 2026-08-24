import Link from "next/link";
import ChatDemo from "../components/ChatDemo";
import Reveal from "../components/Reveal";
import Typewriter from "../components/Typewriter";
import { chapters, statusLabel } from "../lib/chapters";

const stackGroups = [
  {
    name: "Orchestration & agents",
    tools: ["LangGraph", "LangChain", "Pydantic", "FastMCP", "langchain-mcp-adapters"],
  },
  {
    name: "Retrieval & search",
    tools: ["Pinecone", "BM25 (rank_bm25)", "Cohere Rerank", "multilingual-e5-large"],
  },
  {
    name: "Model serving",
    tools: ["Ollama (local)", "Groq API", "gemma3n", "Mistral", "Llama"],
  },
  {
    name: "Real-time & voice",
    tools: ["Node.js", "Express", "Deepgram (STT)", "ElevenLabs (TTS)"],
    planned: ["Deepgram (STT)", "ElevenLabs (TTS)"],
  },
  {
    name: "Evaluation & data",
    tools: ["RAGAS", "pandas", "matplotlib", "custom 1–5 quality rubric"],
  },
  {
    name: "Web & product",
    tools: ["Next.js", "React", "Streamlit", "Python", "PyYAML"],
  },
];

const bioText =
  "I'm Muhammad Romadhon, an AI Engineer. I build retrieval pipelines that cite their sources, multi-agent systems that coordinate instead of guessing, and — right now — a real-time voice assistant, one working increment at a time. The five projects below are how I actually work, not a highlight reel.";

export default function Home() {
  return (
    <>
      <section className="opening">
        <div className="container">
          <div className="opening-inner">
            <div className="avatar-monogram" aria-hidden="true">
              MR
            </div>
            <div>
              <h1>Muhammad Romadhon</h1>
              <p className="tagline">Systems, Not Scripts</p>
              <p>
                <Typewriter text={bioText} speed={12} startDelay={250} />
              </p>
            </div>
          </div>
          <div className="scroll-cue" aria-hidden="true">
            <span>Scroll to see the work</span>
            <span className="scroll-cue-arrow">↓</span>
          </div>
        </div>
      </section>

      <section id="chapters">
        <div className="container-wide">
          <h2>Chapters</h2>
          <div className="chapters-list">
            {chapters.map((ch, i) => (
              <Reveal key={ch.slug} delay={i * 60}>
                <Link href={`/work/${ch.slug}`} className="chapter-item">
                  <div>
                    <span className="chapter-index">{String(i + 1).padStart(2, "0")}</span>
                    <span className={`chapter-status ${ch.status === "in-progress" ? "in-progress" : ""}`}>
                      <span className="dot" />
                      {statusLabel(ch.status)}
                    </span>
                    <span className="chapter-title">{ch.title}</span>
                    <span className="chapter-desc">{ch.desc}</span>
                  </div>
                  <div className="chapter-diagram" aria-hidden="true">
                    <ch.Diagram />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section id="ask">
        <div className="container">
          <Reveal>
            <h2>Ask</h2>
            <p>
              A small demo, not a support bot: ask it about any of the
              projects above and it&apos;ll answer from what&apos;s
              actually documented here — nothing invented.
            </p>
            <ChatDemo />
          </Reveal>
        </div>
      </section>

      <section id="stack">
        <div className="container-wide">
          <h2>Tech Stack</h2>
          <p>
            What actually shows up across these five projects, grouped by
            what it&apos;s for. Dashed chips are planned, not built yet.
          </p>
          <div className="stack-grid">
            {stackGroups.map((group, i) => (
              <Reveal key={group.name} delay={i * 50}>
                <div className="stack-category">
                  <h3>{group.name}</h3>
                  <div className="stack-chips">
                    {group.tools.map((tool) => (
                      <span
                        key={tool}
                        className={`stack-chip ${group.planned?.includes(tool) ? "planned" : ""}`}
                      >
                        {tool}
                      </span>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
