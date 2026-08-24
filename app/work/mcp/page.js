import { McpDiagram } from "../../../components/diagrams";
import Reveal from "../../../components/Reveal";
import { BackToChapters, ChapterPager } from "../../../components/ChapterNav";

export const metadata = {
  title: "Tools an agent can actually use — Muhammad Romadhon",
};

export default function McpCaseStudy() {
  return (
    <article className="container">
      <BackToChapters />
      <p className="case-study-meta">Chapter — MCP Tooling · In progress</p>
      <h1>Tools an agent can actually use</h1>

      <Reveal>
        <div className="diagram-block">
          <McpDiagram />
          <p className="diagram-caption">one agent, one client, dumb single-purpose servers</p>
        </div>
      </Reveal>

      <h2>The problem</h2>
      <p>
        An LLM agent is only as useful as the tools it can reliably call.
        Most MCP examples online stop at a single toy server with dummy
        data — which doesn&apos;t say much about whether the pattern holds
        up once there&apos;s more than one server, or once it needs to run
        somewhere other than a local stdio process.
      </p>

      <h2>How I approached it</h2>
      <p>
        Rather than one single-purpose server, I built this as a
        multi-server showcase: a <strong>weather server</strong> backed by
        a real API (Open-Meteo, not mocked data) and a{" "}
        <strong>filesystem server</strong> sandboxed to a specific
        directory it&apos;s allowed to touch — each independent Python
        processes that know nothing about LLMs or LangChain. A single{" "}
        <code>client.py</code> connects to all of them at once via{" "}
        <code>MultiServerMCPClient</code> and reasons over which tool to
        call through a LangGraph agent. I&apos;m building it up in
        deliberate phases: solid single-server foundation → multi-server →
        transport upgrade (stdio to Streamable HTTP) → security/auth →
        observability and testing.
      </p>

      <h2>Tech stack</h2>
      <div className="stack-chips">
        <span className="stack-chip">Python</span>
        <span className="stack-chip">FastMCP</span>
        <span className="stack-chip">LangGraph</span>
        <span className="stack-chip">langchain-mcp-adapters</span>
        <span className="stack-chip">Open-Meteo API</span>
        <span className="stack-chip">Ollama</span>
      </div>

      <h2>Result</h2>
      <p>
        A multi-server MCP setup that actually separates concerns — tool
        servers stay dumb and single-purpose, the agent stays the only
        thing that reasons — with the transport, security, and
        observability phases still ahead as I keep building it out.
      </p>

      <ChapterPager currentSlug="mcp" />
    </article>
  );
}
