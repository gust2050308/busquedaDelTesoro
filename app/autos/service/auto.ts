import type {
  AutoMutationResponse,
  AutosResponse,
  DeleteResponse,
} from "../types/api";
import { ApiError } from "../types/api";
import type { Auto, AutoInput } from "../types/auto";
import {
  findByIdInStore,
  getAllFromStore,
  insertInStore,
  nextId,
  removeFromStore,
  searchByNameInStore,
  updateInStore,
} from "./autoStore";

const API_BASE = "https://api.local/autos/v1";

/**
 * Capa de servicio que simula llamadas HTTP a una API REST.
 * Los métodos son async y devuelven respuestas con la clave `autos`.
 */
export const autoService = {
  /** GET /autos — listar todos */
  async getAll(): Promise<AutosResponse> {
    return request("GET", `${API_BASE}`);
  },

  /** GET /autos/:id — obtener uno */
  async getById(id: string): Promise<AutosResponse> {
    return request("GET", `${API_BASE}/${id}`);
  },

  /** GET /autos/search?s= — buscar por marca o modelo */
  async searchByName(name: string): Promise<AutosResponse> {
    return request("GET", `${API_BASE}/search`, { s: name });
  },

  /** POST /autos — crear auto */
  async create(input: AutoInput): Promise<AutoMutationResponse> {
    return request("POST", `${API_BASE}`, input);
  },

  /** PUT /autos/:id — actualizar auto */
  async update(id: string, input: AutoInput): Promise<AutoMutationResponse> {
    return request("PUT", `${API_BASE}/${id}`, input);
  },

  /** DELETE /autos/:id — eliminar auto */
  async delete(id: string): Promise<DeleteResponse> {
    return request("DELETE", `${API_BASE}/${id}`);
  },
};

type HttpMethod = "GET" | "POST" | "PUT" | "DELETE";

async function request<T>(
  method: HttpMethod,
  url: string,
  body?: AutoInput | { s: string },
): Promise<T> {
  // Simula latencia de red
  await delay(80);

  if (method === "GET" && url === API_BASE) {
    return { autos: getAllFromStore() } as T;
  }

  if (method === "GET" && url.startsWith(`${API_BASE}/search`)) {
    const query = (body as { s: string })?.s ?? "";
    const autos = searchByNameInStore(query);
    return { autos: autos.length > 0 ? autos : null } as T;
  }

  if (method === "GET" && url.startsWith(`${API_BASE}/`)) {
    const id = url.replace(`${API_BASE}/`, "");
    const auto = findByIdInStore(id);
    if (!auto) throw new ApiError(404, `Auto con id ${id} no encontrado`);
    return { autos: [auto] } as T;
  }

  if (method === "POST" && url === API_BASE) {
    const input = body as AutoInput;
    validateInput(input);
    const auto: Auto = { id: nextId(), ...input };
    insertInStore(auto);
    return { autos: [auto] } as T;
  }

  if (method === "PUT" && url.startsWith(`${API_BASE}/`)) {
    const id = url.replace(`${API_BASE}/`, "");
    const input = body as AutoInput;
    validateInput(input);
    const updated = updateInStore(id, { id, ...input });
    if (!updated) throw new ApiError(404, `Auto con id ${id} no encontrado`);
    return { autos: [updated] } as T;
  }

  if (method === "DELETE" && url.startsWith(`${API_BASE}/`)) {
    const id = url.replace(`${API_BASE}/`, "");
    const removed = removeFromStore(id);
    if (!removed) throw new ApiError(404, `Auto con id ${id} no encontrado`);
    return { message: `Auto ${id} eliminado correctamente` } as T;
  }

  throw new ApiError(500, "Ruta no implementada");
}

function validateInput(input: AutoInput): void {
  if (!input.brand.trim()) {
    throw new ApiError(400, "La marca es obligatoria");
  }
  if (!input.model.trim()) {
    throw new ApiError(400, "El modelo es obligatorio");
  }
  if (!Number.isFinite(input.year) || input.year <= 0) {
    throw new ApiError(400, "El año no es válido");
  }
  if (!Number.isFinite(input.price) || input.price < 0) {
    throw new ApiError(400, "El precio no es válido");
  }
}

function delay(ms: number): Promise<void> {
  return new Promise((resolve) => setTimeout(resolve, ms));
}
