import { VoiceDiagram } from "../../../components/diagrams";
import Reveal from "../../../components/Reveal";
import { BackToChapters, ChapterPager } from "../../../components/ChapterNav";

export const metadata = {
  title: "AI that talks back, in real time — Muhammad Romadhon",
};

export default function VoiceAssistantCaseStudy() {
  return (
    <article className="container">
      <BackToChapters />
      <p className="case-study-meta">Chapter — Real-Time Voice AI · In progress</p>
      <h1>AI that talks back, in real time</h1>

      <Reveal>
        <div className="diagram-block">
          <VoiceDiagram />
          <p className="diagram-caption">solid = working today · dashed = planned next</p>
        </div>
      </Reveal>

      <h2>The problem</h2>
      <p>
        A voice assistant is really three hard problems stacked on top of
        each other — accurate speech-to-text, a model that responds fast
        enough to feel like a conversation, and natural-sounding
        text-to-speech — and getting any one of them wrong breaks the
        illusion. I&apos;m building this one increment at a time rather
        than all at once, to keep each piece verifiably working before
        adding the next.
      </p>

      <h2>How I approached it</h2>
      <p>
        Increment 1, currently working: a browser chat interface talking to
        a locally-run LLM (Ollama, gemma3n) through an Express backend —
        text in, text out, no audio yet. This establishes the core loop
        and connection handling before the harder real-time pieces get
        added. Next increments bring in Deepgram for speech-to-text and
        ElevenLabs for text-to-speech, followed by streaming, interrupt
        handling, and latency optimization.
      </p>

      <h2>Tech stack</h2>
      <div className="stack-chips">
        <span className="stack-chip">Node.js</span>
        <span className="stack-chip">Express</span>
        <span className="stack-chip">Ollama (gemma3n)</span>
        <span className="stack-chip planned">Deepgram (STT)</span>
        <span className="stack-chip planned">ElevenLabs (TTS)</span>
      </div>

      <h2>Result</h2>
      <p>
        Still in progress — the working piece so far is the core
        request/response loop and local LLM integration. I&apos;d rather
        show this honestly as work-in-progress than pretend it&apos;s
        finished.
      </p>

      <ChapterPager currentSlug="voice-assistant" />
    </article>
  );
}
