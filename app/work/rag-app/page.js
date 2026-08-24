import { RagDiagram } from "../../../components/diagrams";
import Reveal from "../../../components/Reveal";
import { BackToChapters, ChapterPager } from "../../../components/ChapterNav";

export const metadata = {
  title: "Retrieval you can trust — Muhammad Romadhon",
};

export default function RagAppCaseStudy() {
  return (
    <article className="container">
      <BackToChapters />
      <p className="case-study-meta">Chapter — RAG System · Live</p>
      <h1>Retrieval you can trust</h1>

      <Reveal>
        <div className="diagram-block">
          <RagDiagram />
          <p className="diagram-caption">query → hybrid retrieval → rerank → cited answer</p>
        </div>
      </Reveal>

      <h2>The problem</h2>
      <p>
        Standard RAG setups tend to fall apart in two ways: they miss exact
        keyword matches that pure semantic search glosses over, and they
        hand the LLM whatever the retriever ranked first — even when that
        chunk isn&apos;t actually relevant. The result is answers that sound
        confident but aren&apos;t grounded in anything.
      </p>

      <h2>How I approached it</h2>
      <p>
        Instead of relying on a single retrieval method, I combined dense
        vector search (Pinecone) with a local BM25 keyword retriever,
        merged through LangChain&apos;s <code>EnsembleRetriever</code> — so
        the system catches both semantic meaning and exact terms. Every
        result is then re-scored by a Cohere cross-encoder reranker before
        it ever reaches the LLM. The system prompt (versioned in{" "}
        <code>prompts.yaml</code>) enforces strict citation: answers must
        cite the exact paragraph and page number they came from, and if
        the system can&apos;t point to a source, it declines to answer
        rather than guess. Every answer in the UI shows exactly which
        source chunks it came from.
      </p>

      <h2>Tech stack</h2>
      <div className="stack-chips">
        <span className="stack-chip">Python</span>
        <span className="stack-chip">Streamlit</span>
        <span className="stack-chip">LangChain</span>
        <span className="stack-chip">Ollama</span>
        <span className="stack-chip">Pinecone</span>
        <span className="stack-chip">rank_bm25</span>
        <span className="stack-chip">Cohere Rerank</span>
        <span className="stack-chip">RAGAS</span>
        <span className="stack-chip">PyYAML</span>
      </div>

      <h2>Result</h2>
      <p>
        A working pipeline that ingests PDF/TXT/DOCX through the UI,
        indexes them automatically, and is scored end-to-end by an
        automated eval script rather than eyeballed — a habit I picked up
        from wanting to know a RAG pipeline is actually working, not just
        running.
      </p>

      <p>
        <a
          href="https://github.com/adhon-01/rag_app_document"
          target="_blank"
          rel="noopener noreferrer"
        >
          View on GitHub →
        </a>
      </p>

      <ChapterPager currentSlug="rag-app" />
    </article>
  );
}
