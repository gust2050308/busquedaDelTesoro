"use client";

import { useEffect, useState, type FormEvent } from "react";
import type { Auto, AutoInput } from "../../types/auto";
import { Button } from "../atoms/Button";
import { Input } from "../atoms/Input";
import { Select } from "../atoms/Select";
import { Textarea } from "../atoms/Textarea";
import { FormField } from "../molecules/FormField";

const EMPTY_FORM: AutoInput = {
  brand: "",
  model: "",
  year: new Date().getFullYear(),
  price: 0,
  fuel: "Gasolina",
  description: "",
};

interface AutoFormProps {
  auto: Auto | null;
  onSubmit: (input: AutoInput) => Promise<void>;
  onCancel: () => void;
}

export function AutoForm({ auto, onSubmit, onCancel }: AutoFormProps) {
  const [form, setForm] = useState<AutoInput>(EMPTY_FORM);
  const [submitting, setSubmitting] = useState(false);

  useEffect(() => {
    if (auto) {
      setForm({
        brand: auto.brand,
        model: auto.model,
        year: auto.year,
        price: auto.price,
        fuel: auto.fuel,
        description: auto.description,
      });
    } else {
      setForm(EMPTY_FORM);
    }
  }, [auto]);

  async function handleSubmit(e: FormEvent) {
    e.preventDefault();
    if (!form.brand.trim() || !form.model.trim()) return;
    setSubmitting(true);
    try {
      await onSubmit(form);
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-4">
      <div className="grid gap-4 sm:grid-cols-2">
        <FormField label="Marca">
          <Input
            type="text"
            required
            value={form.brand}
            onChange={(e) => setForm({ ...form, brand: e.target.value })}
            placeholder="Toyota"
          />
        </FormField>

        <FormField label="Modelo">
          <Input
            type="text"
            required
            value={form.model}
            onChange={(e) => setForm({ ...form, model: e.target.value })}
            placeholder="Corolla"
          />
        </FormField>

        <FormField label="Año">
          <Input
            type="number"
            required
            min={1900}
            max={2100}
            value={form.year}
            onChange={(e) =>
              setForm({ ...form, year: Number(e.target.value) })
            }
            placeholder="2023"
          />
        </FormField>

        <FormField label="Precio (USD)">
          <Input
            type="number"
            required
            min={0}
            step={100}
            value={form.price}
            onChange={(e) =>
              setForm({ ...form, price: Number(e.target.value) })
            }
            placeholder="25000"
          />
        </FormField>

        <FormField label="Combustible">
          <Select
            value={form.fuel}
            onChange={(e) =>
              setForm({
                ...form,
                fuel: e.target.value as AutoInput["fuel"],
              })
            }
          >
            <option value="Gasolina">Gasolina</option>
            <option value="Diésel">Diésel</option>
            <option value="Eléctrico">Eléctrico</option>
            <option value="Híbrido">Híbrido</option>
          </Select>
        </FormField>

        <FormField label="Descripción" className="sm:col-span-2">
          <Textarea
            rows={3}
            value={form.description}
            onChange={(e) =>
              setForm({ ...form, description: e.target.value })
            }
            placeholder="Detalles del auto..."
          />
        </FormField>
      </div>

      <div className="flex justify-end gap-2 border-t border-neutral-100 pt-4">
        <Button type="button" variant="ghost" disabled={submitting} onClick={onCancel}>
          Cancelar
        </Button>
        <Button type="submit" disabled={submitting}>
          {submitting ? "Guardando..." : auto ? "Guardar" : "Crear"}
        </Button>
      </div>
    </form>
  );
}
