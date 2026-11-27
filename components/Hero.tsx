import Image from "next/image";
import Link from "next/link";
import CustomButton from "./CustomButton";

const Hero = () => (
  <section className="relative isolate flex min-h-[720px] items-center overflow-hidden bg-black md:min-h-[820px]">
    <Image
      src="/images/maincar.png"
      alt=""
      fill
      priority
      sizes="100vw"
      className="object-cover object-center opacity-50 md:object-contain md:object-right"
    />
    <div className="absolute inset-0 -z-0 bg-gradient-to-r from-black via-black/80 to-black/35" />
    <div className="absolute inset-0 -z-0 bg-gradient-to-t from-black via-transparent to-black/20" />
    <div className="relative z-10 mx-auto w-full max-w-[1440px] px-5 pb-12 pt-32 md:px-16">
      <p className="mb-5 text-sm font-semibold uppercase tracking-[0.3em] text-red-400">
        Biola Autos
      </p>
      <h1 className="max-w-3xl text-5xl font-bold leading-tight text-white md:text-7xl">
        Find the car that moves you.
      </h1>
      <p className="mt-6 max-w-xl text-lg text-slate-300 md:text-xl">
        Explore a handpicked range of vehicles, from everyday comfort to
        unforgettable performance.
      </p>
      <Link href="/view-all" className="mt-9 inline-flex">
        <CustomButton
          title="Explore cars"
          type="button"
          containerStyle="rounded-full bg-red-400 px-7 py-3 font-semibold text-black transition hover:bg-red-300"
        />
      </Link>
    </div>
  </section>
);

export default Hero;
