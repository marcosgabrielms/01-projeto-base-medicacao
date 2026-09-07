/**
 * ============================================================
 * CAMADA DE COMUNICAÇÃO
 * ------------------------------------------------------------
 * Único arquivo autorizado a chamar `fetch`. Mesmo padrão do
 * Mini-Prontuário (Semana 01).
 * ============================================================
 */

const MEDICATIONS_URL = "/api/medications";

// ============================================================
// PASSO 2 — listMedications()
// ============================================================

export async function listMedications() {
  const response = await fetch(MEDICATIONS_URL);

  if (!response.ok) {
    throw new Error(
      `Não foi possível carregar (HTTP ${response.status})`
    );
  }

  return response.json();
}

// ============================================================
// PASSO 3 — createMedication(medication)
// ============================================================

export async function createMedication(medication) {
  const response = await fetch(MEDICATIONS_URL, {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
    },
    body: JSON.stringify(medication),
  });

  if (!response.ok) {
    const body = await response.json();

    throw new Error(
      body.error || `Erro ao cadastrar (HTTP ${response.status})`
    );
  }

  return response.json();
}

// ============================================================
// PASSO 4 — implemente getMedication(id)
export async function getMedication(id) {
  const response = await fetch(`${MEDICATIONS_URL}/${id}`);

  if (response.status === 404) {
    throw new Error("Prescrição não encontrada.");
  }

  if (!response.ok) {
    throw new Error(
      `Não foi possível carregar a prescrição (HTTP ${response.status})`
    );
  }

  return response.json();
}
// ============================================================


// ============================================================
// PASSO 5 — implemente removeMedication(id)
export async function removeMedication(id) {
  const response = await fetch(`${MEDICATIONS_URL}/${id}`, {
    method: "DELETE",
  });

  if (response.status === 404) {
    throw new Error("Prescrição não encontrada.");
  }

  if (response.status !== 204) {
    throw new Error(
      `Não foi possível suspender a prescrição (HTTP ${response.status})`
    );
  }
}
// ============================================================