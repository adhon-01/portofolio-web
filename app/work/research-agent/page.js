import { AgentDiagram } from "../../../components/diagrams";
import Reveal from "../../../components/Reveal";
import { BackToChapters, ChapterPager } from "../../../components/ChapterNav";

export const metadata = {
  title: "Agents that coordinate — Muhammad Romadhon",
};

export default function ResearchAgentCaseStudy() {
  return (
    <article className="container">
      <BackToChapters />
      <p className="case-study-meta">Chapter — Multi-Agent System · Live</p>
      <h1>Agents that coordinate</h1>

      <Reveal>
        <div className="diagram-block">
          <AgentDiagram />
          <p className="diagram-caption">supervisor routes to specialists → human-approved report</p>
        </div>
      </Reveal>

      <h2>The problem</h2>
      <p>
        Researching a company — profile, competitors, recent news, market
        position — is really four different jobs stitched together. A
        single agent trying to do all of it tends to be shallow at each
        one, or slow because it does everything sequentially.
      </p>

      <h2>How I approached it</h2>
      <p>
        I split the work by role: a <strong>Supervisor</strong> reads the
        current state and routes to whichever specialist should act next —
        a <strong>Searcher</strong> that fans a topic out into four
        parallel sub-queries (profile, competitors, news, market position)
        via LangGraph&apos;s <code>Send</code> API, an{" "}
        <strong>Analyst</strong> that turns combined search results into
        structured insight (Pydantic output, pure reasoning, no tools), and
        a <strong>Writer</strong> that produces the final report. Before
        the graph actually ends, it routes through a human{" "}
        <strong>Approval</strong> step via <code>interrupt()</code> —
        the report doesn&apos;t finalize until a person signs off or asks
        for a revision, which sends it back to the Writer.
      </p>

      <h2>Tech stack</h2>
      <div className="stack-chips">
        <span className="stack-chip">LangGraph</span>
        <span className="stack-chip">Send API</span>
        <span className="stack-chip">interrupt()</span>
        <span className="stack-chip">Groq API</span>
        <span className="stack-chip">Pydantic</span>
      </div>

      <h2>Result</h2>
      <p>
        A system that turns a company name into a structured,
        human-approved report — with robustness, persistence, evaluation,
        and parallelization built in over the course of eight development
        phases, not bolted on after the fact.
      </p>

      <ChapterPager currentSlug="research-agent" />
    </article>
  );
}
