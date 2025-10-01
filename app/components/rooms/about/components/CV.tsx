import PdfViewer from "@/app/components/ui/PdfViewer";
import "../about-styles.css";
import Figure from "@/app/components/typography/Figure";
import SmartImage from "@/app/components/ui/SmartImage";

export default function CV() {
  return (
    <article className="about-container">
      <Figure cover>
        <SmartImage
          src="/about/cv/cover.jpeg"
          alt="CV"
          width={1920}
          height={1080}
        />
      </Figure>
      <header className="about-header">
        <p className="about-meta">CV ⋅ 2025</p>
        <h1 className="about-title">Curriculum Vitae</h1>
      </header>
      <PdfViewer
        src="/about/cv/cv.pdf"
        title="Curriculum Vitae"
        height="1000px"
      />
    </article>
  );
}
