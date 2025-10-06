// app/components/rooms/projects/BlackPowerStation.tsx
import SmartImage from "@/app/components/ui/SmartImage";
import Figure from "@/app/components/typography/Figure";
import "../project-styles.css";
import Callout from "@/app/components/typography/Callout";
import MediaGrid from "@/app/components/typography/MediaGrid";

export default function BlackPowerStation() {
  return (
    <article className="project-container" data-kind="project">
      <Figure cover>
        <SmartImage
          src="/projects/black-power-station/cover.jpeg"
          alt="Black Power Station cover"
          width={1920}
          height={1080}
          priority
        />
      </Figure>
      <div className="content-title">
        <h1>
          Black Power Station <span> 2018 </span>
        </h1>
      </div>
      <div className="content-body">
        <Callout>
          <p>
            <i> The Black Power Station </i> is a digital audiobook archive and
            mobile sound installation. The collaborative project works with US
            archives and archivists to produce digital and physical collection
            of audiobooks from authors of African descent that were published
            before 1923 but have fallen out of print.
          </p>
        </Callout>
        <p>
          The proposed project is titled The Black Power Station and it is a
          digital audiobook archive and mobile sound installation. Working
          mobile and working small is a growing interest in my work and thinking
          about mobility, place, and space, are a part of a growing body of
          projects that are a part of a practice of Black geography. For the
          Givens Artists in Residence Program, I am proposing to create a mobile
          listening station comprised of audiobooks and sound works. To do this
          I will collaborate with others who want to act as readers and make a
          small unobstrctive recording box that can be used in to make the
          recordings. Together we will work as artist-readers to identify and
          record, as spoken-texts, literature written by writers of African
          descent that have fallen out of print. Like many people, we habitually
          listen to audiobooks and podcasts and are a part of the growing
          community of listeners who have popularized the online audiobook
          service Audible. We have worked with archival materials in past
          projects, and a part of this interest in archives we have thought
          deeply about documentarian practices and the reanimation of those
          materials. This project uses the process of sonification, making text
          into sound, and in some cases using radio documentary methods to make
          materials that are difficult to access available for larger public
          use. The Black Power Station will exist as both a physical space,
          inside a mobile art space so that it may travel as a part of an
          ongoing mobile artist residency project, and it will also exist
          online.
        </p>
      </div>
      <div className="content-body">
        <h2 className="content-heading">
          {" "}
          Physical Installation : A Mobile Listening Station
        </h2>
      </div>
      <Figure caption="Physical Installation : A Mobile Listening Station">
        <SmartImage
          src="/projects/black-power-station/center1.jpeg"
          alt="Physical Installation : A Mobile Listening Station"
          width={5760}
          height={3840}
        />
      </Figure>
      <MediaGrid>
        <figure>
          <SmartImage
            src="/projects/black-power-station/mg2-1.jpeg"
            alt="Physical Installation : A Mobile Listening Station"
            width={5760}
            height={3840}
          />
          <figcaption>Installation: image 1</figcaption>
        </figure>
        <figure>
          <SmartImage
            src="/projects/black-power-station/mg2-2.jpeg"
            alt="Physical Installation : A Mobile Listening Station"
            width={5760}
            height={3840}
          />
          <figcaption>Installation: image 2</figcaption>
        </figure>
      </MediaGrid>
      <div className="content-body">
        <h2 className="content-heading"> Digital Audiobook Archive</h2>
      </div>
      <Figure caption="Digital Audiobook Archive">
        <video
          src="/projects/black-power-station/screen-recording.mp4"
          width={1920}
          height={1080}
          loop
          playsInline
          controls
        />
      </Figure>
      <div className="content-divider "></div>
    </article>
  );
}
