"use client";

import { useMemo } from "react";
import { CarProps, ShowAllCarsProps } from "@/types";
import CarCard from "./CarCard";
import { CarCardSkeleton } from "./skeleton";

const categoryKeywords: Record<string, string[]> = {
  suv: ["suv"],
  supercars: ["supercar", "sport"],
  sedan: ["sedan"],
  crv: ["crv"],
};

const normalize = (value: string) => value.toLowerCase().replace(/[^a-z0-9]/g, "");

const matchesCategory = (car: CarProps, category: string) => {
  const keywords = categoryKeywords[normalize(category)];
  if (!keywords) return true;

  const carDescription = normalize(
    `${car.typeOfclass} ${car.carTitle} ${car.model} ${car.carType}`,
  );
  return keywords.some((keyword) => carDescription.includes(normalize(keyword)));
};

const ShowAllCars = ({ allCars, isLoading, category }: ShowAllCarsProps) => {
  const visibleCars = useMemo(
    () => allCars.filter((car) => matchesCategory(car, category ?? "")),
    [allCars, category],
  );

  return (
    <section className="w-full px-4 py-8 md:px-8">
      <div className="mb-8">
        <p className="text-sm font-semibold uppercase tracking-[0.25em] text-red-400">
          Biola Autos
        </p>
        <h1 className="mt-2 text-3xl font-bold md:text-4xl">
          {category ? `${category} collection` : "Available cars"}
        </h1>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 2xl:grid-cols-4">
        {visibleCars.map((car) => (
          <CarCard key={car._id} car={car} />
        ))}
        {isLoading &&
          Array.from({ length: 8 }, (_, index) => (
            <CarCardSkeleton key={`loading-${index}`} />
          ))}
      </div>

      {!isLoading && visibleCars.length === 0 && (
        <p className="py-12 text-center text-lg text-slate-400">
          No cars are currently listed in this category.
        </p>
      )}
    </section>
  );
};

export default ShowAllCars;
