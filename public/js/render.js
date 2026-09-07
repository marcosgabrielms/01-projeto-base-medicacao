/**
 * ============================================================
 * RENDERIZAÇÃO
 * ------------------------------------------------------------
 * Desenha o estado na tela. Não decide nada. Mesmo padrão do
 * Mini-Prontuário.
 * ============================================================
 */

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;");
}

function formatDateTime(isoDateTime) {
  const [datePart, timePart] = isoDateTime.split("T");
  const [year, month, day] = datePart.split("-");
  return `${day}/${month}/${year} às ${timePart}`;
}

function medicationCardTemplate(med) {
  return `
    <li class="medication-card" data-medication-id="${med.id}" role="button" tabindex="0">
      <h2 class="medication-card__name">${escapeHtml(med.medicationName)} — ${escapeHtml(med.dosage)}</h2>
      <p class="medication-card__meta">${escapeHtml(med.patientName)}</p>
      <p class="medication-card__meta">${escapeHtml(med.route)} · ${formatDateTime(med.scheduledAt)}</p>
    </li>
  `;
}

function emptyStateTemplate() {
  return `
    <li>
      <div class="empty-state">
        <p class="empty-state__title">Nada por aqui</p>
        <p class="m-0">Nenhuma prescrição cadastrada ainda.</p>
      </div>
    </li>
  `;
}

// ============================================================
// PASSO 2 — implemente renderMedicationList(medications, container)
//   vazio -> emptyStateTemplate(); senão -> map + join('') com medicationCardTemplate

export function renderMedicationList(medications, container) {
  if (medications.length === 0) {
    container.innerHTML = emptyStateTemplate();
    return;
  }

  container.innerHTML = medications
    .map(medicationCardTemplate)
    .join("");
}
// ============================================================


export function renderCounter(count, container) {
  container.textContent = `${count} prescrição(ões) no painel`;
}

export function renderLoading(container) {
  container.innerHTML = `<li><div class="empty-state"><p class="empty-state__title">Carregando…</p></div></li>`;
}

export function renderError(message, container) {
  container.innerHTML = `<li><div class="empty-state"><p class="empty-state__title">Algo deu errado</p><p class="m-0">${escapeHtml(message)}</p></div></li>`;
}

// ============================================================
// PASSO 4 — implemente renderDetail(state, container)
export function renderDetail(state, container) {
  const medication = state.selectedMedication;

  if (!medication) {
    container.hidden = true;
    container.innerHTML = "";
    return;
  }

  container.hidden = false;

  container.innerHTML = `
    <div class="detail-card">
      <h2>${escapeHtml(medication.medicationName)}</h2>

      <p><strong>Paciente:</strong> ${escapeHtml(medication.patientName)}</p>
      <p><strong>Dosagem:</strong> ${escapeHtml(medication.dosage)}</p>
      <p><strong>Via:</strong> ${escapeHtml(medication.route)}</p>
      <p><strong>Horário:</strong> ${formatDateTime(medication.scheduledAt)}</p>

      ${
        medication.notes
          ? `<p><strong>Observações:</strong> ${escapeHtml(medication.notes)}</p>`
          : ""
      }

      <button id="remove-button">Suspender</button>
      <button id="close-detail-button">Fechar</button>
    </div>
  `;
}
// ============================================================
