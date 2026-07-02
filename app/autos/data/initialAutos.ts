import type { Auto } from "../types/auto";

export const INITIAL_AUTOS: Auto[] = [
  {
    id: "1",
    brand: "Toyota",
    model: "Corolla",
    year: 2023,
    price: 25000,
    fuel: "Gasolina",
    description:
      "Sedán compacto confiable, con bajo consumo de combustible y excelente valor de reventa.",
  },
  {
    id: "2",
    brand: "Tesla",
    model: "Model 3",
    year: 2024,
    price: 42000,
    fuel: "Eléctrico",
    description:
      "Sedán eléctrico con gran autonomía, conducción asistida y actualizaciones de software por aire.",
  },
  {
    id: "3",
    brand: "Toyota",
    model: "Prius",
    year: 2022,
    price: 28000,
    fuel: "Híbrido",
    description:
      "Híbrido pionero, referente en eficiencia de combustible para la ciudad.",
  },
];
