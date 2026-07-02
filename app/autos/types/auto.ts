export type FuelType = "Gasolina" | "Diésel" | "Eléctrico" | "Híbrido";

export interface Auto {
  id: string;
  brand: string;
  model: string;
  year: number;
  price: number;
  fuel: FuelType;
  description: string;
}

export type AutoInput = Omit<Auto, "id">;
