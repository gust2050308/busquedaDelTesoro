import { INITIAL_AUTOS } from "../data/initialAutos";
import type { Auto } from "../types/auto";

/** Base de datos en memoria (simula el backend detrás de la API) */
let autos: Auto[] = [...INITIAL_AUTOS];

export function getAllFromStore(): Auto[] {
  return [...autos];
}

export function findByIdInStore(id: string): Auto | undefined {
  return autos.find((a) => a.id === id);
}

export function searchByNameInStore(query: string): Auto[] {
  const term = query.trim().toLowerCase();
  if (!term) return getAllFromStore();
  return autos.filter((a) =>
    `${a.brand} ${a.model}`.toLowerCase().includes(term),
  );
}

export function insertInStore(auto: Auto): Auto {
  autos = [...autos, auto];
  return auto;
}

export function updateInStore(id: string, data: Auto): Auto | null {
  const index = autos.findIndex((a) => a.id === id);
  if (index === -1) return null;
  autos = autos.map((a) => (a.id === id ? data : a));
  return data;
}

export function removeFromStore(id: string): boolean {
  const exists = autos.some((a) => a.id === id);
  if (!exists) return false;
  autos = autos.filter((a) => a.id !== id);
  return true;
}

export function nextId(): string {
  const numericIds = autos
    .map((a) => parseInt(a.id, 10))
    .filter((n) => !Number.isNaN(n));
  if (numericIds.length === 0) return "1";
  return String(Math.max(...numericIds) + 1);
}
