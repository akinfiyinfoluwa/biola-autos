import { Hero } from "@/components";
import Image from "next/image";
import Link from "next/link";
import { FiDollarSign, FiHeadphones, FiShield, FiCheckCircle } from "react-icons/fi";

const dealershipFeatures = [
  { label: "Trusted vehicles", Icon: FiShield },
  { label: "Clear pricing", Icon: FiDollarSign },
  { label: "Quality checked", Icon: FiCheckCircle },
  { label: "Helpful support", Icon: FiHeadphones },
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
    image: "/images/image.png",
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
        className="mx-auto grid max-w-[1440px] grid-cols-2 gap-3 px-5 py-12 md:grid-cols-4 md:gap-5 md:px-16 md:py-16"
      >
        {dealershipFeatures.map(({ label, Icon }) => (
          <div
            key={label}
            aria-label={label}
            title={label}
            className="flex h-24 items-center justify-center rounded-xl border border-white/10 bg-gradient-to-br from-zinc-900 to-black shadow-[0_12px_35px_rgba(245,158,11,0.08)] md:h-28"
          >
            <Icon aria-hidden="true" className="text-red-400" size={34} />
          </div>
        ))}
      </section>

      <section id="categories" className="mx-auto max-w-[1440px] px-5 pb-16 md:px-16 md:pb-24">
        <div className="mb-7 flex flex-wrap items-end justify-between gap-4">
          <div>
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
              className="group relative isolate flex min-h-[340px] overflow-hidden rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-800 via-zinc-900 to-black"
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

      <section id="about" className="border-y border-white/10 bg-zinc-950">
        <div className="mx-auto max-w-[1440px] px-5 py-16 md:px-16 md:py-24">
          <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-400">
            About Biola Autos
          </p>
          <h2 className="mt-3 max-w-3xl text-3xl font-bold md:text-5xl">
            A better way to find your next car.
          </h2>
          <p className="mt-5 max-w-2xl text-base leading-7 text-slate-300 md:text-lg">
            We make it easier to explore vehicles that fit your needs, compare
            your options, and choose with confidence. From practical daily
            drivers to standout performance cars, your next drive starts here.
          </p>
        </div>
      </section>

      <section id="contact" className="mx-auto max-w-[1440px] px-5 py-16 md:px-16 md:py-24">
        <div className="flex flex-col items-start justify-between gap-6 rounded-2xl border border-white/10 bg-gradient-to-r from-zinc-900 to-black p-7 md:flex-row md:items-center md:p-10">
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
          <div className="flex flex-wrap gap-3">
            <a
              href="mailto:hello@gmail.com"
              className="shrink-0 rounded-full bg-red-400 px-6 py-3 font-semibold text-black transition hover:bg-red-300"
            >
              Email us
            </a>
            <Link
              href="/view-all"
              className="shrink-0 rounded-full border border-white/20 px-6 py-3 font-semibold text-white transition hover:border-red-400 hover:text-red-400"
            >
              Browse inventory
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}
