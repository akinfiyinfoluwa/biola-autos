import { MouseEventHandler } from "react";

export interface CarProps {
  capacity: number;
  carTitle: string;
  carType: string;
  cityMPG: number;
  cylinders: number;
  combinationMPG: number;
  drive: string;
  fuelCapacity: number;
  fuelType: string;
  highwayMPG: number;
  imageFiles: string[];
  location: string;
  manufacturer: string;
  model: string;
  rentPrice: number;
  shortDescription: string;
  transmission: string;
  typeOfclass: string;
  year: string;
  _id: string;
}

export interface CustomButtonProps {
  title: string;
  type: "button" | "submit" | "reset";
  handleClick?: MouseEventHandler<HTMLButtonElement>;
  icon?: JSX.Element;
  containerStyle?: string;
  isLoading?: boolean;
}

export interface CardCardProps {
  car: CarProps;
}

export interface ShowAllCarsProps {
  allCars: CarProps[];
  isLoading: boolean;
  category?: string;
}
