// app/components/rooms/projects/SayItBackToMe.tsx
import Image from "next/image";
import "../project-styles.css";

export default function SayItBackToMe() {
  return (
    <article className="project-container">
      {/* Cover image */}
      <figure className="project-cover">
        <Image
          src="/projects/say-it-back-to-me/cover.jpg"
          alt="Say It Back to Me cover"
          width={1920}
          height={1080}
          priority
        />
        <figcaption className="project-caption">say it back to me</figcaption>
      </figure>

      {/* Title box */}
      <div className="project-title">
        <h1>
          Say It Back To Me <span className="project-year">2016</span>
        </h1>
      </div>

      {/* Body */}
      <div className="project-body">
        <p>
          Introductory text for the project. Replace this with the real
          narrative, context, and details. Keep paragraphs succinct for
          scannability and use quote and callout styles as needed.
        </p>

        <div className="project-quote">
          <p className="project-quote-text">
            "A short quote or guiding statement for this project."
          </p>
          <div className="project-quote-cite"> Attribution</div>
        </div>
      </div>

      {/* Optional centerpiece image */}
      <figure className="project-figure-centerpiece">
        <Image
          src="/projects/say-it-back-to-me/centerpiece.jpg"
          alt="Say It Back to Me centerpiece"
          width={1600}
          height={1067}
        />
        <figcaption className="project-caption">Centerpiece caption</figcaption>
      </figure>

      {/* Media grid */}
      <section className="project-media">
        <figure className="project-figure-framed">
          <Image
            src="/projects/say-it-back-to-me/image-1.jpg"
            alt="Work still"
            width={1600}
            height={1067}
          />
          <figcaption className="project-caption">Still one</figcaption>
        </figure>

        <figure>
          <Image
            src="/projects/say-it-back-to-me/image-2.jpg"
            alt="Work still two"
            width={1600}
            height={1067}
          />
          <figcaption className="project-caption">Still two</figcaption>
        </figure>

        <figure className="project-figure-framed">
          <video
            src="/projects/say-it-back-to-me/video.mp4"
            controls
            playsInline
          />
          <figcaption className="project-caption">Video excerpt</figcaption>
        </figure>
      </section>
    </article>
  );
}
