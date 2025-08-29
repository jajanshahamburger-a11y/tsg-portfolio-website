// app/components/rooms/projects/SaltWaterSweetWater.tsx
import Image from "next/image";
import "../project-styles.css";

export default function SaltWaterSweetWater() {
  return (
    <article className="project-container">
      <figure className="project-cover">
        <Image
          src="/projects/salt-water-sweet-water/cover.jpg"
          alt="Salt Water Sweet Water cover"
          width={1920}
          height={1080}
          priority
        />
        <figcaption className="project-caption">
          salt water sweet water: camera floating on the mississippi
        </figcaption>
      </figure>

      <div className="project-title">
        <h1>
          Salt Water Sweet Water <span className="project-year">2019</span>
        </h1>
      </div>
      <div className="project-body">
        <p>
          This work grew out of another project, “There’s Something in the
          Water.” I wanted to float a camera down the Mississippi River.
          Initially I wanted to capture images of the landscape surrounding the
          river because I was interested in it as a vein of connection. I was
          thinking about relationships between the Upper Midwest and the
          Southeastern United States, drawing on the story of Ibo Landing,
          Yemaya (a Salt water deity, for the Gulf) and Oshun (a fresh water
          deity, for the river). As I spent more time with the river I decided
          to try to focus less on making images but to deploy the phenomenology
          of sensing landscapes, allowing viewers the experience of being not
          the object of images but to be destabilized by being inside the image
          apparatus itself, feeling the hydrology of the water and witnessing
          the still and moving image that the camera obscura creates.
          Referencing the architecture of an inverted ship, it provided a
          cinematic experience.
        </p>
      </div>
      <figure className="project-figure-centerpiece">
        <Image
          src="/projects/salt-water-sweet-water/image1.jpg"
          alt="Salt Water Sweet Water centerpiece"
          width={1920}
          height={1080}
          priority
        />
        <figcaption className="project-caption">image 1</figcaption>
      </figure>
      <figure className="project-figure-centerpiece">
        <Image
          src="/projects/salt-water-sweet-water/image2.jpg"
          alt="Salt Water Sweet Water centerpiece"
          width={1920}
          height={1080}
          priority
        />
        <figcaption className="project-caption">image 2</figcaption>
      </figure>
      <figure className="project-figure-centerpiece">
        <Image
          src="/projects/salt-water-sweet-water/image3.jpg"
          alt="Salt Water Sweet Water centerpiece"
          width={1920}
          height={1080}
          priority
        />
        <figcaption className="project-caption">image 3</figcaption>
      </figure>
      <div className="project-body">
        <p>
          There have been two iterations of this project. One staged on Buffalo
          Beyou at Allen’s Landing in Houston, Texas in 2019 and the other
          situated at Lake Pickerel in Saint Paul, Minnesota in 2021.
        </p>
        <div className="project-divider"></div>
      </div>
    </article>
  );
}
