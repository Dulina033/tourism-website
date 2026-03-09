export interface Destination {
  id: number;
  name: string;
  description: string;
  image: string;
}

export interface TourPackage {
  id: number;
  name: string;
  duration: string;
  price: number;
  description: string;
  image: string;
  highlights?: string[];
  gallery?: string[];
}