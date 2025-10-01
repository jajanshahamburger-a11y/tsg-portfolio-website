import PdfViewer from "@/app/components/ui/PdfViewer";
import Figure from "@/app/components/typography/Figure";
import SmartImage from "@/app/components/ui/SmartImage";

export default function TheresSomethingInTheWater() {
  return (
    <article className="musing-container">
      <Figure cover>
        <SmartImage
          src="/musings/theres-something-in-the-water/cover.jpeg"
          alt="There's Something in the Water"
          width={1526}
          height={1080}
        />
      </Figure>
      <header className="musing-header">
        <p className="musing-meta">Essay ⋅ 2019</p>
        <h1 className="musing-title">There's Something in the Water</h1>
      </header>
      <div className="musing-body prose max-w-none">
        <p>
          This essay was originally published as 'There's Something in the
          Water' in Open Rivers: Rethinking Water, Place & Community, no. 13,
          Spring 2019.{" "}
          <a href="https://openrivers.lib.umn.edu/article/theres-something-in-the-water/">
            You can read the full article here.
          </a>
          .
        </p>
      </div>
      <div className="musing-pdf-container">
        <PdfViewer
          src="/musings/theres-something-in-the-water/There's Something in the Water.pdf"
          title="There's Something in the Water"
          height="1000px"
        />
      </div>
    </article>
  );
}
