// app/components/rooms/projects/NeitherOneOrSomewhereInBetween.tsx
import Image from "next/image";
import "../project-styles.css";

export default function NeitherOneOrSomewhereInBetween() {
  return (
    <article className="project-container">
      <figure className="project-cover">
        <Image
          src="/projects/neither-one-or-somewhere-inbetween/cover.jpg"
          alt="Neither One or Somewhere In Between cover"
          width={1920}
          height={1080}
        />
      </figure>
      <div className="project-title">
        <h1>
          Neither One or Somewhere In Between{" "}
          <span className="project-year">2018</span>
        </h1>
      </div>
      <div className="project-body">
        <p>
          This Project utilized icons from Ousmane Sembéne’s 1969 film La Noire
          de (Black Girl), such as the mask, as a collision of video and
          sculpture. Viewer’s accessed the moving image by looking into the eyes
          of a replica of Sembene’s mask. Sembene’s film was also edited. Images
          deleted and re ordered as a conversion between a narrator, myself, and
          a ghost. A silent video, of subtitles only text, written by myself
          with excerpts from Black feminist theorists M. Jacqui Alexander,
          Katherine McKittrick, Omi-seke Tinsley as well as Frantz Fanon.
          Chicago DJ Ayana Contreras produced a soundtrack for the installation
          in which she sampled audio from a Cameroonian singer contemporaneous
          to Sembéne and Fanon.
        </p>
      </div>
      <figure className="project-figure-centerpiece">
        <Image
          src="/projects/neither-one-or-somewhere-inbetween/exhibition.jpg"
          alt="Neither One or Somewhere In Between exhibition"
          width={1920}
          height={1080}
        />
        <figcaption className="project-media-caption">exhibition</figcaption>
      </figure>
      <figure className="project-figure-centerpiece">
        <Image
          src="/projects/neither-one-or-somewhere-inbetween/image1.jpg"
          alt="Neither One or Somewhere In Between Image 1"
          width={1920}
          height={1080}
        />
        <figcaption className="project-media-caption">image 1</figcaption>
      </figure>
      <figure className="project-figure-centerpiece">
        <Image
          src="/projects/neither-one-or-somewhere-inbetween/many.jpg"
          alt="Neither One or Somewhere In Between image 2"
          width={1920}
          height={1080}
        />
        <figcaption className="project-media-caption">image 2</figcaption>
      </figure>
      <div className="project-media">
        <figure className="project-media-item-tall">
          <Image
            src="/projects/neither-one-or-somewhere-inbetween/mg-1.1.jpg"
            alt="Neither One or Somewhere In Between Image 1"
            width={1920}
            height={1080}
          />
          <figcaption className="project-media-caption">image 1</figcaption>
        </figure>
        <figure className="project-media-item-tall">
          <Image
            src="/projects/neither-one-or-somewhere-inbetween/mg-1.2.jpg"
            alt="Neither One or Somewhere In Between Image 2"
            width={1920}
            height={1080}
          />
          <figcaption className="project-media-caption">image 2</figcaption>
        </figure>
        <figure className="project-media-item-tall">
          <Image
            src="/projects/neither-one-or-somewhere-inbetween/mg-1.3.jpg"
            alt="Neither One or Somewhere In Between Image 3"
            width={1920}
            height={1080}
          />
          <figcaption className="project-media-caption">image 3</figcaption>
        </figure>
        <figure className="project-media-item-tall">
          <Image
            src="/projects/neither-one-or-somewhere-inbetween/mg-1.4.jpg"
            alt="Neither One or Somewhere In Between Image 4"
            width={1920}
            height={1080}
          />
          <figcaption className="project-media-caption">image 4</figcaption>
        </figure>
        <figure className="project-media-item-tall">
          <Image
            src="/projects/neither-one-or-somewhere-inbetween/mg-1.5.jpg"
            alt="Neither One or Somewhere In Between Image 5"
            width={1920}
            height={1080}
          />
          <figcaption className="project-media-caption">image 5</figcaption>
        </figure>
        <figure className="project-media-item-tall">
          <Image
            src="/projects/neither-one-or-somewhere-inbetween/mg-1.6.jpg"
            alt="Neither One or Somewhere In Between Image 6"
            width={1920}
            height={1080}
          />
          <figcaption className="project-media-caption">image 6</figcaption>
        </figure>
        <figure className="project-media-item-tall">
          <Image
            src="/projects/neither-one-or-somewhere-inbetween/mg-1.7.jpg"
            alt="Neither One or Somewhere In Between Image 7"
            width={1920}
            height={1080}
          />
          <figcaption className="project-media-caption">image 7</figcaption>
        </figure>
        <figure className="project-media-item-tall">
          <Image
            src="/projects/neither-one-or-somewhere-inbetween/mg-1.8.jpg"
            alt="Neither One or Somewhere In Between Image 8"
            width={1920}
            height={1080}
          />
          <figcaption className="project-media-caption">image 8</figcaption>
        </figure>
        <figure className="project-media-item-tall">
          <Image
            src="/projects/neither-one-or-somewhere-inbetween/mg-1.9.jpg"
            alt="Neither One or Somewhere In Between Image 9"
            width={1920}
            height={1080}
          />
          <figcaption className="project-media-caption">image 9</figcaption>
        </figure>
        <figure className="project-media-item-tall">
          <Image
            src="/projects/neither-one-or-somewhere-inbetween/mg-1.10.jpg"
            alt="Neither One or Somewhere In Between Image 10"
            width={1920}
            height={1080}
          />
          <figcaption className="project-media-caption">image 10</figcaption>
        </figure>
        <figure className="project-media-item-tall">
          <Image
            src="/projects/neither-one-or-somewhere-inbetween/mg-1.11.jpg"
            alt="Neither One or Somewhere In Between Image 11"
            width={1920}
            height={1080}
          />
          <figcaption className="project-media-caption">image 11</figcaption>
        </figure>
        <figure className="project-media-item-tall">
          <Image
            src="/projects/neither-one-or-somewhere-inbetween/mg-1.12.jpg"
            alt="Neither One or Somewhere In Between Image 12"
            width={1920}
            height={1080}
          />
          <figcaption className="project-media-caption">image 12</figcaption>
        </figure>
      </div>
    </article>
  );
}
