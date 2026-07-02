"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
  type ReactNode,
} from "react";
import { autoService } from "../service/auto";
import type { Auto, AutoInput } from "../types/auto";

interface AutosContextValue {
  autos: Auto[];
  loading: boolean;
  error: string | null;
  addAuto: (input: AutoInput) => Promise<void>;
  updateAuto: (id: string, input: AutoInput) => Promise<void>;
  deleteAuto: (id: string) => Promise<void>;
  getAuto: (id: string) => Promise<Auto | undefined>;
  searchAutos: (name: string) => Promise<void>;
  refreshAutos: () => Promise<void>;
}

const AutosContext = createContext<AutosContextValue | null>(null);

export function AutosProvider({ children }: { children: ReactNode }) {
  const [autos, setAutos] = useState<Auto[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refreshAutos = useCallback(async () => {
    setLoading(true);
    setError(null);
    try {
      const { autos } = await autoService.getAll();
      setAutos(autos ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error al cargar autos");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    refreshAutos();
  }, [refreshAutos]);

  const addAuto = useCallback(
    async (input: AutoInput) => {
      setError(null);
      try {
        await autoService.create(input);
        await refreshAutos();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al crear auto");
        throw err;
      }
    },
    [refreshAutos],
  );

  const updateAuto = useCallback(
    async (id: string, input: AutoInput) => {
      setError(null);
      try {
        await autoService.update(id, input);
        await refreshAutos();
      } catch (err) {
        setError(
          err instanceof Error ? err.message : "Error al actualizar auto",
        );
        throw err;
      }
    },
    [refreshAutos],
  );

  const deleteAuto = useCallback(
    async (id: string) => {
      setError(null);
      try {
        await autoService.delete(id);
        await refreshAutos();
      } catch (err) {
        setError(err instanceof Error ? err.message : "Error al eliminar auto");
        throw err;
      }
    },
    [refreshAutos],
  );

  const getAuto = useCallback(async (id: string) => {
    try {
      const { autos } = await autoService.getById(id);
      return autos?.[0];
    } catch {
      return undefined;
    }
  }, []);

  const searchAutos = useCallback(async (name: string) => {
    setLoading(true);
    setError(null);
    try {
      const { autos } = await autoService.searchByName(name);
      setAutos(autos ?? []);
    } catch (err) {
      setError(err instanceof Error ? err.message : "Error en la búsqueda");
    } finally {
      setLoading(false);
    }
  }, []);

  const value = useMemo(
    () => ({
      autos,
      loading,
      error,
      addAuto,
      updateAuto,
      deleteAuto,
      getAuto,
      searchAutos,
      refreshAutos,
    }),
    [
      autos,
      loading,
      error,
      addAuto,
      updateAuto,
      deleteAuto,
      getAuto,
      searchAutos,
      refreshAutos,
    ],
  );

  return (
    <AutosContext.Provider value={value}>{children}</AutosContext.Provider>
  );
}

export function useAutos() {
  const ctx = useContext(AutosContext);
  if (!ctx) {
    throw new Error("useAutos debe usarse dentro de AutosProvider");
  }
  return ctx;
}
