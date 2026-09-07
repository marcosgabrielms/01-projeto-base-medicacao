/**
 * ============================================================
 * ORQUESTRAÇÃO
 * ------------------------------------------------------------
 * evento -> ação -> estado -> render -> tela. Sempre nesse sentido.
 * ============================================================
 */
import {
  listMedications,
  createMedication,
  getMedication,
  removeMedication
} from "./api.js";

import {
  subscribe,
  getState,
  setMedications,
  setError,
  addMedication,
  selectMedication,
  clearSelection,
  setDetailError,
  removeMedicationFromState
} from "./state.js";

import {
  renderMedicationList,
  renderCounter,
  renderLoading,
  renderError,
  renderDetail
} from "./render.js";

const medicationListElement = document.querySelector("#medication-list");
const resultCounterElement = document.querySelector("#result-counter");
const detailPanelElement = document.querySelector("#detail-panel");

const patientNameInput = document.querySelector("#patient-name-input");
const medicationNameInput = document.querySelector("#medication-name-input");
const dosageInput = document.querySelector("#dosage-input");
const routeInput = document.querySelector("#route-input");
const scheduledAtInput = document.querySelector("#scheduled-at-input");
const notesInput = document.querySelector("#notes-input");
const saveButton = document.querySelector("#save-button");
const formFeedbackElement = document.querySelector("#form-feedback");

/** A única função que desenha a tela inteira. */
function renderApp(state) {
  if (state.errorMessage) {
    renderError(state.errorMessage, medicationListElement);
    resultCounterElement.textContent = "";
    return;
  }
  if (state.isLoading) {
    renderLoading(medicationListElement);
    resultCounterElement.textContent = "";
    return;
  }

  renderMedicationList(state.medications, medicationListElement);
  renderDetail(state, detailPanelElement);
  renderCounter(state.medications.length, resultCounterElement);
}

// ============================================================
// PASSO 2 — carga inicial
subscribe(renderApp);

async function start() {
  renderApp(getState());

  try {
    const medications = await listMedications();
    setMedications(medications);
  } catch (error) {
    setError(error.message);
  }
}

start();
// ============================================================


// ============================================================
// PASSO 3 — clique em "Cadastrar prescrição"
  saveButton.addEventListener("click", async () => {
  saveButton.disabled = true;
  formFeedbackElement.textContent = "";

  try {
    const created = await createMedication({
      patientName: patientNameInput.value,
      medicationName: medicationNameInput.value,
      dosage: dosageInput.value,
      route: routeInput.value,
      scheduledAt: scheduledAtInput.value,
      notes: notesInput.value,
    });

    addMedication(created);

    patientNameInput.value = "";
    medicationNameInput.value = "";
    dosageInput.value = "";
    scheduledAtInput.value = "";
    notesInput.value = "";

    formFeedbackElement.textContent =
      "Prescrição cadastrada com sucesso.";
  } catch (error) {
    formFeedbackElement.textContent = error.message;
  } finally {
    saveButton.disabled = false;
  }
});
// ============================================================


// ============================================================
// PASSO 4 — clique num cartão da lista (delegação de evento no <ul>)
medicationListElement.addEventListener("click", async (event) => {
  const card = event.target.closest("[data-medication-id]");

  if (!card) {
    return;
  }

  const id = Number(card.dataset.medicationId);

  try {
    await getMedication(id);
    selectMedication(id);
  } catch (error) {
    setDetailError(error.message);
  }
});

detailPanelElement.addEventListener("click", (event) => {
  if (event.target.id === "close-detail-button") {
    clearSelection();
  }
})
// ============================================================


// ============================================================
// PASSO 5 — clique em "Suspender" dentro do painel de detalhe
detailPanelElement.addEventListener("click", async (event) => {
  if (event.target.id !== "remove-button") {
    return;
  }

  const state = getState();

  try {
    await removeMedication(state.selectedId);
    removeMedicationFromState(state.selectedId);
  } catch (error) {
    setDetailError(error.message);
  }
});
// ============================================================
