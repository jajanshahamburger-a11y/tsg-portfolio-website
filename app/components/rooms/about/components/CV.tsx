import PdfViewer from "@/app/components/ui/PdfViewer";
import "../about-styles.css";
import Figure from "@/app/components/typography/Figure";
import SmartImage from "@/app/components/ui/SmartImage";

export default function CV() {
  return (
    <article className="about-container" data-kind="about">
      <header className="about-header">
        <div>
          <p className="about-meta">CV ⋅ 2025</p>
          <h1 className="about-title">Curriculum Vitae</h1>
        </div>
        <a
          href="/about/cv/cv.pdf"
          download="Tia-Simone_Gardner_CV.pdf"
          className="about-download-button"
        >
          Download CV
        </a>
      </header>
      <PdfViewer
        src="/about/cv/cv.pdf"
        title="Curriculum Vitae"
        height="1000px"
      />
    </article>
  );
}
