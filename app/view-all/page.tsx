"use client";

import { ShowAllCars } from "@/components";
import { CarProps } from "@/types";
import { useEffect, useState } from "react";
import toast from "react-hot-toast";

const ViewAllCars = ({
  searchParams,
}: {
  searchParams: { category?: string };
}) => {
  const [allCars, setAllCars] = useState<CarProps[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    let isMounted = true;

    const fetchAllCars = async () => {
      try {
        const response = await fetch("/api/car?limit=100");
        if (!response.ok) {
          throw new Error("Failed to fetch cars.");
        }

        const cars: CarProps[] = await response.json();
        if (isMounted) {
          setAllCars(cars.reverse());
        }
      } catch (error) {
        console.error(error);
        toast.error("Failed to fetch cars.");
      } finally {
        if (isMounted) {
          setIsLoading(false);
        }
      }
    };

    void fetchAllCars();
    return () => {
      isMounted = false;
    };
  }, []);

  return (
    <section className="mx-auto min-h-screen max-w-[1440px] px-4 pb-16 pt-28 md:px-12">
      <ShowAllCars
        allCars={allCars}
        isLoading={isLoading}
        category={searchParams.category}
      />
    </section>
  );
};

export default ViewAllCars;
