import { BenchDiagram } from "../../../components/diagrams";
import Reveal from "../../../components/Reveal";
import { BackToChapters, ChapterPager } from "../../../components/ChapterNav";

export const metadata = {
  title: "Measuring, not guessing — Muhammad Romadhon",
};

export default function LocalSlmBenchmarkCaseStudy() {
  return (
    <article className="container">
      <BackToChapters />
      <p className="case-study-meta">Chapter — Evaluation / Benchmarking · Live</p>
      <h1>Measuring, not guessing</h1>

      <Reveal>
        <div className="diagram-block">
          <BenchDiagram />
          <p className="diagram-caption">speed metrics + manual quality rubric, checked against each other</p>
        </div>
      </Reveal>

      <h2>The problem</h2>
      <p>
        Local models keep getting more viable as quantization improves, but
        &quot;faster&quot; and &quot;good enough&quot; are two different
        claims. Most comparisons only measure one of them.
      </p>

      <h2>How I approached it</h2>
      <p>
        I built a framework that evaluates local models (Mistral, Llama,
        and others served via Ollama) across reasoning, code generation,
        summarization, and instruction-following prompt sets — combining
        automated performance tracking (latency, time-to-first-token,
        tokens/sec) with a structured 1–5 manual quality rubric, so speed
        gains get checked against whether the output is actually usable.
      </p>

      <h2>Tech stack</h2>
      <div className="stack-chips">
        <span className="stack-chip">Ollama</span>
        <span className="stack-chip">Python</span>
        <span className="stack-chip">pandas</span>
        <span className="stack-chip">matplotlib</span>
      </div>

      <h2>Result</h2>
      <p>
        A repeatable way to compare local models on both axes at once,
        instead of picking one based on a single benchmark number or a
        vibe.
      </p>

      <p>
        <a
          href="https://github.com/adhon-01/local_slm_benchmark"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub →
        </a>
      </p>

      <ChapterPager currentSlug="local-slm-benchmark" />
    </article>
  );
}
