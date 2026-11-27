import Image from "next/image";
import UiverseCtaButton from "./UiverseCtaButton";

const Hero = () => (
  <section className="relative isolate flex min-h-[600px] items-center overflow-hidden bg-black md:min-h-[800px] border border-white/10">
    <Image
      src="/images/maincar.png"
      alt=""
      fill
      priority
      sizes="100vw"
      className="hero-image object-cover object-center opacity-50 md:object-contain md:object-right"
    />
    <div className="absolute inset-0 -z-0 bg-gradient-to-r from-black via-black/80 to-black/35" />
    <div className="absolute inset-0 -z-0 bg-gradient-to-t from-black via-transparent to-black/20" />
    <div className="hero-copy relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-12 pt-32 md:px-16">
      <p className="hero-eyebrow mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-red-400">
        Biola Autos
      </p>
      <h1 className="hero-title max-w-3xl text-5xl font-bold leading-tight text-white md:text-7xl">
        Find the car that moves you.
      </h1>
      <p className="hero-description mt-6 max-w-xl text-lg text-slate-300 md:text-xl">
        Explore a handpicked range of vehicles, from everyday comfort to
        unforgettable performance.
      </p>
      <div className="hero-action mt-9">
        <UiverseCtaButton href="mailto:hello@gmail.com" label="MESSAGE US" compact />
      </div>
    </div>
  </section>
);

export default Hero;
