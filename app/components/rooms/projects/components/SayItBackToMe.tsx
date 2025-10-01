// app/components/rooms/projects/SayItBackToMe.tsx
import SmartImage from "@/app/components/ui/SmartImage";
import Figure from "@/app/components/typography/Figure";
import MediaGrid from "@/app/components/typography/MediaGrid";
import "../project-styles.css";

export default function SayItBackToMe() {
  return (
    <article className="project-container" data-kind="project">
      {/* Cover image */}
      <Figure cover caption="say it back to me">
        <SmartImage
          src="/projects/say-it-back-to-me/cover.jpg"
          alt="Say It Back to Me cover"
          width={1920}
          height={1080}
          priority
        />
      </Figure>

      {/* Title box */}
      <div className="project-title">
        <h1>
          Say It Back To Me <span className="project-year">2016</span>
        </h1>
      </div>

      {/* Body */}
      <div className="content-body prose max-w-none">
        <p>
          Introductory text for the project. Replace this with the real
          narrative, context, and details. Keep paragraphs succinct for
          scannability and use quote and callout styles as needed.
        </p>

        <div className="content-quote">
          <p className="content-quote-text">
            "A short quote or guiding statement for this project."
          </p>
          <div className="content-quote-cite"> Attribution</div>
        </div>
      </div>

      {/* Optional centerpiece image */}
      <Figure caption="Centerpiece caption">
        <SmartImage
          src="/projects/say-it-back-to-me/centerpiece.jpg"
          alt="Say It Back to Me centerpiece"
          width={1600}
          height={1067}
        />
      </Figure>

      {/* Media grid */}
      <MediaGrid>
        <figure className="content-figure-framed">
          <SmartImage
            src="/projects/say-it-back-to-me/image-1.jpg"
            alt="Work still"
            width={1600}
            height={1067}
          />
          <figcaption className="content-media-caption">Still one</figcaption>
        </figure>

        <figure>
          <SmartImage
            src="/projects/say-it-back-to-me/image-2.jpg"
            alt="Work still two"
            width={1600}
            height={1067}
          />
          <figcaption className="content-media-caption">Still two</figcaption>
        </figure>

        <figure className="content-figure-framed">
          <video
            src="/projects/say-it-back-to-me/video.mp4"
            controls
            playsInline
          />
          <figcaption className="content-media-caption">
            Video excerpt
          </figcaption>
        </figure>
      </MediaGrid>
    </article>
  );
}
