// app/components/rooms/projects/UnVessel.tsx
import Image from "next/image";

export default function UnVessel() {
  return (
    <article className="max-w-[95ch] mx-auto">
      {/* Title / Year above cover, left-aligned with inline year */}
      <div className="mb-8">
        <h1 className="font-times-triplex-italic tracking-wide text-4xl leading-tight">
          UnVessel <span className="text-2xl font-futura-light">2021</span>
        </h1>
      </div>

      <figure className="mb-6 ">
        <Image
          src="/projects/unvessel/cover.JPG"
          alt="UnVessel cover"
          width={1920}
          height={1080}
          className="w-full h-auto"
          priority
        />
      </figure>

      {/* Body */}
      <div className="max-w-[90ch] mx-auto">
        <p className="font-times-regular text-lg">
          This project is an experimental site-based work that looks at the
          relationship between Blackness and the river. The work brings together
          aspects of geography, architecture, and a feminist practice of
          unsettling how we think and know racialized place. By placing a camera
          obscura, a small black box that projects an image of the outside world
          onto the walls of its interior, on the river, I seek to change the way
          we passively observe and experience the River and the body's
          relationship to it. A guiding question for this project is, what do
          histories and cartographies that trace and locate Black mobility along
          a river that moves between the Gulf of Mexico and Minnesota reveal
          about the lives and struggles of Black populations contemporarily in
          and between these spaces? The River has been way to think about space,
          time, and mobility and allows me to also ask, how does proximity to
          the river, a source of power and destruction, intersect with economy
          and race to produce and reproduce anti-black landscapes? The
          articulation of space place and time have deep implications for how we
          understand the relations of power, particularly in making legible who
          place is being made and unmade for and what narratives are needed to
          support these processes. Geographer Doreen Massey writes, "If space is
          rather a simultaneity of stories-so-far, then places are collections
          of those stories, articulations within the wider power-geometries of
          space." Place then could, of course, be considered a matter of scale
          and a matter of time but might we also consider it a matter of race.
          Black feminist geographer Katherine McKittrick writes "…a black sense
          of place can be understood as the process of materially and
          imaginatively situating historical and contemporary struggles against
          practices of domination and the difficult entanglements of racial
          encounter." Paradoxically the structuring logic of a Black sense of
          place could both deny Black bodies, histories, and epistemologies the
          rights of place while also binding them to place, the pinnacle example
          of which, at least for McKittrick, being the Plantation. But what
          might we learn about place, power, and change if we looked not at
          seemingly static space, but an unapologetically mobile political
          space, like the River.
        </p>
      </div>

      {/* Media Grid (images keep their size, full width of content column) */}
      <section className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
        <figure>
          <Image
            src="/projects/unvessel/cameraobscura.jpg"
            alt="Camera obscura on the river"
            width={1600}
            height={1067}
            className="w-full h-auto"
          />
          <figcaption className="mt-2 text-xs text-black/60 font-futura-triplex-regular uppercase tracking-wide">
            Camera obscura
          </figcaption>
        </figure>

        <figure>
          <Image
            src="/projects/unvessel/render.jpg"
            alt="UnVessel render"
            width={1600}
            height={1067}
            className="w-full h-auto"
          />
          <figcaption className="mt-2 text-xs text-black/60 font-futura-triplex-regular uppercase tracking-wide">
            Render
          </figcaption>
        </figure>

        <figure>
          <Image
            src="/projects/unvessel/cloudyday.JPG"
            alt="UnVessel on a cloudy day"
            width={1600}
            height={1067}
            className="w-full h-auto"
          />
          <figcaption className="mt-2 text-xs text-black/60 font-futura-triplex-regular uppercase tracking-wide">
            Cloudy day
          </figcaption>
        </figure>

        <figure>
          <video
            src="/projects/unvessel/construction.mp4"
            controls
            playsInline
            className="w-full h-auto"
          />
          <figcaption className="mt-2 text-xs text-black/60 font-futura-triplex-regular uppercase tracking-wide">
            Construction
          </figcaption>
        </figure>
      </section>
    </article>
  );
}
