import PdfViewer from "@/app/components/ui/PdfViewer";
import "../about-styles.css";

export default function AboutMe() {
  return (
    <article className="about-container" data-kind="about">
      <header className="about-header">
        <div>
          <p className="about-meta">About Me ⋅ 2025</p>
          <h1 className="about-title">About Me</h1>
        </div>
        <a
          href="/about/aboutme/aboutme.pdf"
          download="Tia-Simone_Gardner_AboutMe.pdf"
          className="about-download-button"
        >
          ⤵︎ Download About Me
        </a>
      </header>
      <PdfViewer
        src="/about/aboutme/aboutme.pdf"
        title="About Me"
        height="1000px"
      />
    </article>
  );
}
