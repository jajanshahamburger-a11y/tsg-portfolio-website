import PdfViewer from "@/app/components/ui/PdfViewer";
import Figure from "@/app/components/typography/Figure";
import SmartImage from "@/app/components/ui/SmartImage";

export default function Landscrapes() {
  return (
    <article className="musing-container" data-kind="musing">
      <Figure
        cover
        caption="Archer Street ⁄ Detroit Avenue Former Greenwood District Current Arts District, from Essay"
      >
        <SmartImage
          src="/musings/landscrapes/cover.jpeg"
          alt="Landscrapes"
          width={3976}
          height={2652}
        />
      </Figure>
      <header className="musing-header">
        <p className="musing-meta">Photo Essay ⋅ 2021</p>
        <h1 className="musing-title">Landscrapes</h1>
      </header>
      <div className="content-body prose max-w-none">
        <p>
          This essay was originally published as 'Landsc(r)apes' in{" "}
          <i>Scape: Land and Design in the Upper Midwest</i>, Winter 2020
          edition.
        </p>
      </div>
      <div className="musing-pdf-container">
        <PdfViewer
          src="/musings/landscrapes/Landscrape.pdf"
          title="Landscrapes"
          height="1000px"
        />
      </div>
    </article>
  );
}
