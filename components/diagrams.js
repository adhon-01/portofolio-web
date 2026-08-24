// Custom architecture diagrams — one per project. Hand-built SVGs (not
// screenshots) so they document how each system actually flows, and stay
// legible at both thumbnail size (chapter list) and full size (case
// study page). Dashed nodes = planned/not-yet-built.
//
// Every arrow has pathLength="1" so the CSS in globals.css can animate
// stroke-dashoffset from 1 -> 0 regardless of the path's real length —
// the line "draws itself" when the diagram scrolls into view (see the
// .reveal.is-visible rules).

function Arrow({ id }) {
  return (
    <defs>
      <marker
        id={id}
        viewBox="0 0 10 10"
        refX="8"
        refY="5"
        markerWidth="7"
        markerHeight="7"
        orient="auto-start-reverse"
      >
        <path d="M0,0 L10,5 L0,10 z" fill="#6b7078" />
      </marker>
    </defs>
  );
}

function ArrowPath({ d, markerEnd, dashed = false }) {
  return (
    <path
      className={dashed ? "dg-arrow-dashed" : "dg-arrow"}
      markerEnd={markerEnd}
      d={d}
      pathLength="1"
    />
  );
}

function Node({ x, y, w, h, lines, variant = "default" }) {
  const cls =
    variant === "accent"
      ? "dg-node dg-node-accent"
      : variant === "dashed"
      ? "dg-node dg-node-dashed"
      : "dg-node";
  return (
    <g className={cls}>
      <rect x={x} y={y} width={w} height={h} rx="5" />
      {lines.map((line, i) => (
        <text
          key={i}
          x={x + w / 2}
          y={y + h / 2 + (i - (lines.length - 1) / 2) * 12 + 4}
          textAnchor="middle"
        >
          {line}
        </text>
      ))}
    </g>
  );
}

export function RagDiagram() {
  const arrow = "arrow-rag";
  const m = `url(#${arrow})`;
  return (
    <svg className="diagram" viewBox="0 0 660 190" xmlns="http://www.w3.org/2000/svg">
      <Arrow id={arrow} />
      <Node x={16} y={75} w={90} h={40} lines={["Query"]} />
      <Node x={166} y={20} w={120} h={40} lines={["Vector search", "(Pinecone)"]} />
      <Node x={166} y={130} w={120} h={40} lines={["BM25 keyword", "(local)"]} />
      <Node x={346} y={75} w={110} h={40} lines={["Reranker", "(Cohere)"]} variant="accent" />
      <Node x={496} y={75} w={90} h={40} lines={["LLM", "(Ollama)"]} />
      <ArrowPath markerEnd={m} d="M106,95 C130,95 140,40 166,40" />
      <ArrowPath markerEnd={m} d="M106,95 C130,95 140,150 166,150" />
      <ArrowPath markerEnd={m} d="M286,40 C320,40 320,90 346,90" />
      <ArrowPath markerEnd={m} d="M286,150 C320,150 320,100 346,100" />
      <ArrowPath markerEnd={m} d="M456,95 L496,95" />
      <text className="dg-edge-label" x={588} y="90">
        cites source
      </text>
      <ArrowPath markerEnd={m} d="M586,95 C605,95 605,95 620,95" />
    </svg>
  );
}

export function AgentDiagram() {
  const arrow = "arrow-agent";
  const m = `url(#${arrow})`;
  return (
    <svg className="diagram" viewBox="0 0 700 200" xmlns="http://www.w3.org/2000/svg">
      <Arrow id={arrow} />
      <Node x={10} y={80} w={80} h={40} lines={["Company", "name"]} />
      <Node x={130} y={80} w={110} h={40} lines={["Supervisor"]} variant="accent" />
      <Node x={280} y={20} w={110} h={40} lines={["Searcher", "(x4 parallel)"]} />
      <Node x={280} y={140} w={110} h={40} lines={["Analyst"]} />
      <Node x={430} y={80} w={90} h={40} lines={["Writer"]} />
      <Node x={560} y={80} w={120} h={40} lines={["Human", "approval"]} variant="accent" />
      <ArrowPath markerEnd={m} d="M90,100 L130,100" />
      <ArrowPath markerEnd={m} d="M240,100 C260,100 260,40 280,40" />
      <ArrowPath markerEnd={m} d="M240,100 C260,100 260,160 280,160" />
      <ArrowPath markerEnd={m} d="M390,40 C410,40 410,90 430,90" />
      <ArrowPath markerEnd={m} d="M390,160 C410,160 410,105 430,105" />
      <ArrowPath markerEnd={m} d="M520,100 L560,100" />
      <ArrowPath markerEnd={m} dashed d="M560,90 C500,10 460,10 445,80" />
      <text className="dg-edge-label" x={470} y="14">
        revise
      </text>
      <text className="dg-edge-label dg-edge-label-accent" x={690} y="100" textAnchor="end">
        ✓ report
      </text>
    </svg>
  );
}

export function VoiceDiagram() {
  const arrow = "arrow-voice";
  const m = `url(#${arrow})`;
  return (
    <svg className="diagram" viewBox="0 0 620 220" xmlns="http://www.w3.org/2000/svg">
      <Arrow id={arrow} />
      <Node x={10} y={90} w={100} h={40} lines={["Browser"]} />
      <Node x={200} y={90} w={110} h={40} lines={["Express"]} variant="accent" />
      <Node x={400} y={90} w={130} h={40} lines={["Ollama", "(gemma3n, local)"]} />
      <Node x={200} y={16} w={130} h={38} lines={["Deepgram (STT)", "planned"]} variant="dashed" />
      <Node x={400} y={166} w={130} h={38} lines={["ElevenLabs (TTS)", "planned"]} variant="dashed" />
      <ArrowPath markerEnd={m} d="M110,105 L200,105" />
      <ArrowPath markerEnd={m} d="M310,105 L400,105" />
      <ArrowPath markerEnd={m} d="M400,118 C330,140 200,140 110,118" />
      <text className="dg-edge-label" x={255} y="140" textAnchor="middle">
        text response
      </text>
      <ArrowPath markerEnd={m} dashed d="M60,90 C60,50 130,40 200,35" />
      <ArrowPath markerEnd={m} dashed d="M465,130 C465,150 465,150 465,166" />
    </svg>
  );
}

export function McpDiagram() {
  const arrow = "arrow-mcp";
  const m = `url(#${arrow})`;
  return (
    <svg className="diagram" viewBox="0 0 560 200" xmlns="http://www.w3.org/2000/svg">
      <Arrow id={arrow} />
      <Node x={10} y={80} w={130} h={40} lines={["LangGraph agent"]} variant="accent" />
      <Node x={190} y={80} w={160} h={40} lines={["MultiServerMCP", "Client"]} />
      <Node x={400} y={20} w={150} h={40} lines={["Weather server", "(Open-Meteo)"]} />
      <Node x={400} y={140} w={150} h={40} lines={["Filesystem server", "(sandboxed)"]} />
      <ArrowPath markerEnd={m} d="M140,100 L190,100" />
      <ArrowPath markerEnd={m} d="M350,95 C375,95 375,40 400,40" />
      <ArrowPath markerEnd={m} d="M350,105 C375,105 375,160 400,160" />
    </svg>
  );
}

export function BenchDiagram() {
  const arrow = "arrow-bench";
  const m = `url(#${arrow})`;
  return (
    <svg className="diagram" viewBox="0 0 660 200" xmlns="http://www.w3.org/2000/svg">
      <Arrow id={arrow} />
      <Node x={10} y={80} w={110} h={40} lines={["Prompt sets"]} />
      <Node x={160} y={80} w={140} h={40} lines={["Local models", "(Ollama)"]} variant="accent" />
      <Node x={340} y={20} w={150} h={40} lines={["Perf metrics", "(latency, tok/s)"]} />
      <Node x={340} y={140} w={150} h={40} lines={["Quality rubric", "(manual 1–5)"]} />
      <Node x={530} y={80} w={120} h={40} lines={["Comparison", "report"]} />
      <ArrowPath markerEnd={m} d="M120,100 L160,100" />
      <ArrowPath markerEnd={m} d="M300,95 C320,95 320,40 340,40" />
      <ArrowPath markerEnd={m} d="M300,105 C320,105 320,160 340,160" />
      <ArrowPath markerEnd={m} d="M490,40 C510,40 510,90 530,90" />
      <ArrowPath markerEnd={m} d="M490,160 C510,160 510,105 530,105" />
    </svg>
  );
}
