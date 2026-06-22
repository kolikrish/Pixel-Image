import AnimatedLink from "@/components/AnimatedLink";
import Image from "next/image";
import Link from "next/link";

const projects = [
  ["Architecture Study", "2024", "/works/architecture.jpg", "Spatial interface language for a visual archive."],
  ["Urban Landscapes", "2024", "/works/urban.jpg", "Fast-cut campaign frames with a pixel-forward system."],
  ["Abstract Forms", "2023", "/works/abstract.jpg", "Generative direction for a flexible identity launch."],
  ["Light & Shadow", "2023", "/works/light-shadow.jpg", "Cinematic product storytelling across web surfaces."],
  ["Mountain Signal", "2022", "/works/mountain.jpg", "Editorial landing system built around atmosphere and scale."],
  ["Nature Index", "2022", "/works/nature.jpg", "Image-led collection design with quiet motion details."],
];

export default function WorksPage() {
  return (
    <main className="min-h-screen bg-white text-black">
      <section className="px-[5vw] pb-[6vw] pt-[3vw]">
        <nav className="mb-[8vw] flex items-center justify-between font-mono text-[0.8rem] uppercase tracking-wider text-black/55">
          <Link href="/" className="font-bold text-black">
            PIXEL IMAGE
          </Link>
          <div className="flex gap-6 cursor-pointer">

              <AnimatedLink href="/">
                  Home
              </AnimatedLink>

              <AnimatedLink href="/agency">
                  agency
              </AnimatedLink>
          </div>
        </nav>

        <div className="grid gap-[4vw] border-b border-black/10 pb-[5vw] lg:grid-cols-[1.25fr_0.75fr] lg:items-end">
          <h1 className="text-[18vw] font-medium uppercase leading-[0.74] tracking-tight lg:text-[10vw]">
            Selected <br />
            <span className="font-light italic normal-case">works</span>
          </h1>
          <p className="max-w-xl font-mono text-sm uppercase leading-relaxed tracking-tight text-black/55">
            A compact index of image systems, campaign pages, and interactive directions shaped with motion, code, and visual precision.
          </p>
        </div>
      </section>

      <section className="grid gap-y-[8vw] px-[5vw] pb-[10vw] md:grid-cols-2 md:gap-x-[3vw]">
        {projects.map(([title, year, image, description], index) => (
          <article
            key={title}
            className={index % 2 === 1 ? "md:translate-y-[6vw]" : ""}
          >
            <div className="relative aspect-4/3 overflow-hidden bg-black">
              <Image
                src={image}
                alt={title}
                fill
                sizes="(max-width: 768px) 100vw, 50vw"
                className="object-cover transition duration-700 hover:scale-105"
                priority={index < 2}
              />
            </div>
            <div className="mt-4 flex justify-between gap-6 border-t border-black/10 pt-4 font-mono text-xs uppercase tracking-tight">
              <div>
                <p>{String(index + 1).padStart(2, "0")} - {title}</p>
                <p className="mt-2 max-w-sm text-black/45">{description}</p>
              </div>
              <p className="text-black/40">{year}</p>
            </div>
          </article>
        ))}
      </section>
    </main>
  );
}
