"use client";

import { useState } from "react";
import { useAutos } from "../../context/AutosContext";
import type { Auto, AutoInput } from "../../types/auto";
import { Modal } from "../atoms/Modal";
import { DeleteConfirm } from "../molecules/DeleteConfirm";
import { PageHeader } from "../molecules/PageHeader";
import { SearchBar } from "../molecules/SearchBar";
import { AutoForm } from "../organisms/AutoForm";
import { AutoList } from "../organisms/AutoList";

type FormModal = "create" | "edit" | null;

export function AutoCrud() {
  const {
    autos,
    loading,
    error,
    addAuto,
    updateAuto,
    deleteAuto,
    searchAutos,
    refreshAutos,
  } = useAutos();

  const [formModal, setFormModal] = useState<FormModal>(null);
  const [selectedAuto, setSelectedAuto] = useState<Auto | null>(null);
  const [deletingAuto, setDeletingAuto] = useState<Auto | null>(null);
  const [deleting, setDeleting] = useState(false);
  const [search, setSearch] = useState("");

  function openCreate() {
    setSelectedAuto(null);
    setFormModal("create");
  }

  function openEdit(auto: Auto) {
    setFormModal("edit");
    setSelectedAuto(auto);
  }

  function closeFormModal() {
    setFormModal(null);
    setSelectedAuto(null);
  }

  async function handleSubmit(input: AutoInput) {
    if (formModal === "edit" && selectedAuto) {
      await updateAuto(selectedAuto.id, input);
    } else {
      await addAuto(input);
    }
    closeFormModal();
  }

  async function handleConfirmDelete() {
    if (!deletingAuto) return;
    setDeleting(true);
    try {
      await deleteAuto(deletingAuto.id);
      setDeletingAuto(null);
    } finally {
      setDeleting(false);
    }
  }

  async function handleSearch(e: React.FormEvent) {
    e.preventDefault();
    if (search.trim()) {
      await searchAutos(search);
    } else {
      await refreshAutos();
    }
  }

  return (
    <div className="space-y-8">
      <PageHeader count={autos.length} onCreate={openCreate} />

      <SearchBar value={search} onChange={setSearch} onSubmit={handleSearch} />

      {error && (
        <p className="rounded-lg border border-red-100 bg-red-50 px-4 py-3 text-sm text-red-600">
          {error}
        </p>
      )}

      {loading ? (
        <p className="py-12 text-center text-sm text-neutral-400">
          Cargando autos...
        </p>
      ) : (
        <AutoList
          autos={autos}
          onEdit={openEdit}
          onDelete={setDeletingAuto}
        />
      )}

      <Modal
        open={formModal !== null}
        onClose={closeFormModal}
        title={formModal === "edit" ? "Editar auto" : "Nuevo auto"}
        size="lg"
      >
        <AutoForm
          auto={formModal === "edit" ? selectedAuto : null}
          onSubmit={handleSubmit}
          onCancel={closeFormModal}
        />
      </Modal>

      <Modal
        open={deletingAuto !== null}
        onClose={() => !deleting && setDeletingAuto(null)}
        title="Eliminar auto"
        size="sm"
      >
        {deletingAuto && (
          <DeleteConfirm
            name={`${deletingAuto.brand} ${deletingAuto.model}`}
            deleting={deleting}
            onCancel={() => setDeletingAuto(null)}
            onConfirm={handleConfirmDelete}
          />
        )}
      </Modal>
    </div>
  );
}
