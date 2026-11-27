import Image from "next/image";
import Link from "next/link";
import CustomButton from "./CustomButton";
import { CardCardProps } from "@/types";

const CarCard = ({ car }: CardCardProps) => (
  <article className="w-full rounded-2xl border border-white/10 bg-gradient-to-br from-zinc-900 to-black p-4 transition duration-200 hover:border-red-400/40 hover:shadow-lg hover:shadow-red-500/5">
    <div className="flex items-center justify-between gap-3">
      <h2 className="max-w-[75%] truncate text-lg font-bold capitalize md:text-xl">
        {car.carTitle}
      </h2>
      <span className="text-sm text-slate-400">{car.year}</span>
    </div>
    <p className="mt-1 capitalize text-slate-400">{car.typeOfclass}</p>

    <div className="relative mt-3 h-48 w-full rounded-lg">
      <Image
        src={car.imageFiles?.[1] || car.imageFiles?.[0] || "/images/car.webp"}
        alt={car.carTitle}
        fill
        className="absolute rounded-lg object-contain"
      />
    </div>

    <div className="mt-5 flex items-center justify-between gap-3">
      <div>
        <span className="text-xl font-bold">${car.rentPrice?.toFixed(2)}</span>
        <span className="ml-1 text-sm text-slate-400">/day</span>
      </div>
      <Link href={`/cars/${car._id}`}>
        <CustomButton
          title="More info"
          type="button"
          containerStyle="rounded-full bg-red-400 px-5 text-black transition hover:bg-red-300"
        />
      </Link>
    </div>
  </article>
);

export default CarCard;
