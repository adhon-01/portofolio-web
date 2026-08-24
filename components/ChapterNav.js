import Link from "next/link";
import { chapters } from "../lib/chapters";

export function BackToChapters() {
  return (
    <Link href="/#chapters" className="chapter-back">
      ← Back to chapters
    </Link>
  );
}

export function ChapterPager({ currentSlug }) {
  const index = chapters.findIndex((c) => c.slug === currentSlug);
  const prev = index > 0 ? chapters[index - 1] : null;
  const next = index < chapters.length - 1 ? chapters[index + 1] : null;

  if (!prev && !next) return null;

  return (
    <nav className="chapter-pager" aria-label="Chapter navigation">
      {prev ? (
        <Link href={`/work/${prev.slug}`} className="chapter-pager-link prev">
          <span className="chapter-pager-label">← Previous</span>
          <span className="chapter-pager-title">{prev.title}</span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={`/work/${next.slug}`} className="chapter-pager-link next">
          <span className="chapter-pager-label">Next →</span>
          <span className="chapter-pager-title">{next.title}</span>
        </Link>
      ) : (
        <span />
      )}
    </nav>
  );
}
