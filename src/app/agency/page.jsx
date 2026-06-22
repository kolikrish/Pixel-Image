import AnimatedLink from "@/components/AnimatedLink";
import Image from "next/image";
import Link from "next/link";

const principles = [
  "Motion systems",
  "Digital identity",
  "Interactive direction",
  "Frontend craft",
];

const stats = [
  ["12+", "Launches shaped across brand, product, and campaign surfaces"],
  ["04", "Core disciplines working from strategy through shipped interface"],
  ["01", "Point of view: every pixel should earn its place"],
];

export default function AgencyPage() {
  return (
    <main className="min-h-screen bg-black text-white">
      <section className="relative flex min-h-screen flex-col justify-end overflow-hidden px-[5vw] pb-[5vw]">
        <Image
          src="/works/light-shadow.jpg"
          alt="Abstract light and shadow study"
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45"
        />
        <div className="absolute inset-0 bg-linear-to-t from-black via-black/45 to-black/20" />

        <nav className="relative z-10 flex items-center justify-between py-[3vw] font-mono text-[0.8rem] uppercase tracking-wider text-white/75">
          <Link href="/" className="font-bold text-white">
            PIXEL IMAGE
          </Link>
          <div className="flex gap-6 cursor-pointer">
              <AnimatedLink href="/">
                  Home
              </AnimatedLink>

              <AnimatedLink href="/works">
                  Work
              </AnimatedLink>
          </div>
        </nav>

        <div className="relative z-10 mt-auto grid gap-[4vw] lg:grid-cols-[1.2fr_0.8fr] lg:items-end">
          <h1 className="max-w-5xl text-[14vw] font-medium uppercase leading-[0.78] tracking-tight lg:text-[8vw]">
            Agency <br />
            <span className="font-light italic normal-case">for digital motion</span>
          </h1>
          <p className="max-w-xl font-mono text-sm uppercase leading-relaxed tracking-tight text-white/70 lg:mb-4">
            We build visual systems, interactive pages, and cinematic web moments for brands that want the interface to feel alive.
          </p>
        </div>
      </section>

      <section className="grid gap-10 border-y border-white/10 px-[5vw] py-[8vw] lg:grid-cols-[0.8fr_1.2fr]">
        <p className="font-mono text-sm uppercase tracking-wider text-white/45">Studio Method</p>
        <div className="grid gap-6 sm:grid-cols-2">
          {principles.map((item) => (
            <div key={item} className="border-t border-white/15 pt-5">
              <h2 className="text-2xl uppercase tracking-tight">{item}</h2>
              <p className="mt-4 font-mono text-xs uppercase leading-relaxed text-white/45">
                Direction, rhythm, and implementation tuned until the experience feels intentional from first frame to final click.
              </p>
            </div>
          ))}
        </div>
      </section>

      <section className="px-[5vw] py-[8vw]">
        <div className="grid gap-5 lg:grid-cols-3">
          {stats.map(([value, label]) => (
            <div key={value} className="border border-white/10 p-6">
              <p className="text-[4rem] leading-none tracking-tight">{value}</p>
              <p className="mt-6 font-mono text-xs uppercase leading-relaxed text-white/50">{label}</p>
            </div>
          ))}
        </div>
      </section>
    </main>
  );
}
