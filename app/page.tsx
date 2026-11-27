import { Hero } from "@/components";
import UiverseCtaButton from "@/components/UiverseCtaButton";
import Image from "next/image";
import Link from "next/link";

const dealershipFeatures = [
  {
    label: "Trusted vehicles",
    icon: "https://cdn-icons-png.flaticon.com/128/16178/16178046.png",
  },
  {
    label: "Clear pricing",
    icon: "https://cdn-icons-png.flaticon.com/128/16199/16199578.png",
  },
  {
    label: "Quality checked",
    icon: "https://cdn-icons-png.flaticon.com/128/16178/16178033.png",
  },
  {
    label: "Helpful support",
    icon: "https://cdn-icons-png.flaticon.com/128/16178/16178077.png",
  },
];

const carCategories = [
  {
    name: "SUV",
    category: "suv",
    headline: "Space for every road",
    caption: "Roomy comfort and confident everyday versatility.",
    image: "/images/car.webp",
  },
  {
    name: "Supercars",
    category: "supercars",
    headline: "Made for the extraordinary",
    caption: "Bold design and thrilling performance.",
    image: "/images/maincar.png",
  },
  {
    name: "Sedan",
    category: "sedan",
    headline: "Everyday, elevated",
    caption: "Refined comfort with a composed drive.",
    image: "/images/sedan.png",
  },
  {
    name: "CRV",
    category: "crv",
    headline: "Ready for more",
    caption: "Practical comfort for daily drives and weekend plans.",
    image: "/images/car.webp",
  },
];

export default function Home() {
  return (
    <main className="overflow-hidden bg-black text-white">
      <Hero />

      <section
        aria-label="Dealership features"
        className="landing-section mx-auto grid max-w-[1440px] grid-cols-2 gap-3 px-5 py-12 md:grid-cols-4 md:gap-5 md:px-16 md:py-16"
      >
        {dealershipFeatures.map(({ label, icon }) => (
          <div
            key={label}
            aria-label={label}
            title={label}
            className="feature-card flex h-24 items-center justify-center rounded-xl bg-gradient-to-br from-zinc-900 to-black shadow-[0_12px_35px_rgba(245,158,11,0.08)] md:h-28"
          >
            <Image
              src={icon}
              alt={label}
              width={64}
              height={64}
              unoptimized
              className="h-12 w-12 object-contain md:h-16 md:w-16"
            />
          </div>
        ))}
      </section>

      <section id="categories" className="landing-section mx-auto max-w-[1440px] px-5 pb-16 md:px-16 md:pb-24">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div className="section-heading">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-400">
              Find your fit
            </p>
            <h2 className="mt-2 text-3xl font-bold md:text-4xl">Explore by category</h2>
          </div>
          <Link href="/view-all" className="text-sm font-semibold text-red-400 hover:text-red-300">
            View all cars
          </Link>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {carCategories.map(({ name, category, headline, caption, image }) => (
            <Link
              key={category}
              href={`/view-all?category=${category}`}
              className="category-card group relative isolate flex min-h-[340px] overflow-hidden rounded-2xl bg-gradient-to-br from-zinc-700 via-zinc-700 to-zinc-500"
            >
              <Image
                src={image}
                alt=""
                fill
                sizes="(max-width: 640px) 100vw, (max-width: 1280px) 50vw, 25vw"
                className="object-contain p-4 opacity-70 transition duration-500 group-hover:scale-105 group-hover:opacity-90"
              />
              <div className="absolute inset-0 -z-0 bg-gradient-to-t from-black via-black/75 to-transparent" />
              <div className="relative z-10 mt-auto p-6">
                <p className="text-xs font-semibold uppercase tracking-[0.2em] text-red-400">
                  {headline}
                </p>
                <h3 className="mt-2 text-2xl font-bold">{name}</h3>
                <p className="mt-2 max-w-xs text-sm leading-6 text-slate-300">{caption}</p>
              </div>
            </Link>
          ))}
        </div>
      </section>

      <section id="about" className="landing-section border-y border-white/10 bg-zinc-950">
        <div className="mx-auto grid max-w-[1440px] items-center gap-10 px-5 py-16 md:grid-cols-[0.9fr_1.1fr] md:gap-14 md:px-16 md:py-24">
          <div className="about-copy max-w-xl">
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-400">
              About Biola Autos
            </p>
            <h2 className="mt-3 text-3xl font-bold md:text-5xl">
              Driven by a better car-buying experience.
            </h2>
            <p className="mt-5 text-sm leading-7 text-slate-300 md:text-base">
              At Biola Autos, we believe finding your next car should feel
              exciting, clear, and personal. Our team brings care and attention
              to every step, helping you explore vehicles that fit your life.
            </p>
            <p className="mt-4 text-sm leading-7 text-slate-300 md:text-base">
              From your first look to the moment you drive away, we are here to
              make the journey smooth and the choice one you can feel good
              about.
            </p>
          </div>

          <div className="about-visuals grid grid-cols-2 grid-rows-[150px_150px] gap-3 sm:grid-rows-[190px_190px] md:gap-4">
            <div className="about-image relative row-span-2 overflow-hidden rounded-2xl bg-zinc-900">
              <Image
                src="/images/maincar.png"
                alt="A featured performance car"
                fill
                sizes="(max-width: 768px) 50vw, 30vw"
                className="object-contain p-3"
              />
            </div>
            <div className="experience-card flex flex-col items-center justify-center rounded-2xl bg-zinc-800 px-3 text-center">
              <span className="text-3xl font-bold text-red-400 md:text-5xl">10+</span>
              <span className="mt-1 text-xs font-medium text-slate-200 md:text-sm">
                Years of experience
              </span>
            </div>
            <div className="about-image relative overflow-hidden rounded-2xl bg-zinc-900">
              <Image
                src="/images/sedan.png"
                alt="A luxury sedan from the Biola Autos collection"
                fill
                sizes="(max-width: 768px) 50vw, 25vw"
                className="object-contain p-2"
              />
            </div>
          </div>
        </div>
      </section>

      <section id="contact" className="landing-section mx-auto max-w-[1440px] px-5 py-16 md:px-16 md:py-24">
        <div className="contact-card flex flex-col items-start justify-between gap-6 rounded-2xl bg-gradient-to-r from-zinc-700 to-zinc-800 p-7 md:flex-row md:items-center md:p-10">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-400">
              Contact
            </p>
            <h2 className="mt-2 text-3xl font-bold">Let’s find your next car.</h2>
            <p className="mt-3 max-w-xl text-slate-300">
              Have a question about a vehicle? Email our team at{" "}
              <a
                href="mailto:hello@gmail.com"
                className="font-semibold text-red-400 hover:text-red-300"
              >
                hello@gmail.com
              </a>
              .
            </p>
          </div>
          <div className="flex flex-wrap gap-5">
            <UiverseCtaButton href="mailto:hello@gmail.com" label="EMAIL US" />
            <Link
              href="/view-all"
              className="shrink-0  border border-white/20 px-3 py-4  text-white transition hover:border-red-400 hover:text-red-400"
            >
              Browse inventory
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
