(function () {
  "use strict";

  const MIN_LAMPS = 1;
  const MAX_LAMPS = 8;

  function normalizeLampCount(value) {
    const parsed = Number.parseInt(value, 10);
    if (!Number.isInteger(parsed)) {
      return MIN_LAMPS;
    }
    return Math.min(MAX_LAMPS, Math.max(MIN_LAMPS, parsed));
  }

  function getCombinationCount(lampCount) {
    return 2 ** normalizeLampCount(lampCount);
  }

  function getDecimalValue(bits) {
    return Number.parseInt(bits.join(""), 2);
  }

  if (typeof module !== "undefined" && module.exports) {
    module.exports = { normalizeLampCount, getCombinationCount, getDecimalValue };
  }

  if (typeof document === "undefined") {
    return;
  }

  const lampCountSelect = document.querySelector("#lampCount");
  const lampPanel = document.querySelector("#lampPanel");
  const bitSequence = document.querySelector("#bitSequence");
  const showCombinations = document.querySelector("#showCombinations");
  const showDecimal = document.querySelector("#showDecimal");
  const combinationResult = document.querySelector("#combinationResult");
  const decimalResult = document.querySelector("#decimalResult");
  const combinationValue = document.querySelector("#combinationValue");
  const decimalValue = document.querySelector("#decimalValue");
  const clearLamps = document.querySelector("#clearLamps");

  if (!lampCountSelect || !lampPanel || !bitSequence || !showCombinations ||
      !showDecimal || !combinationResult || !decimalResult ||
      !combinationValue || !decimalValue || !clearLamps) {
    return;
  }

  let bits = [];

  function setButtonState(button, index, state) {
    const isOn = state === 1;
    const position = index + 1;
    button.setAttribute("aria-pressed", String(isOn));
    button.setAttribute(
      "aria-label",
      `Lampadina ${position} ${isOn ? "accesa, bit 1" : "spenta, bit 0"}. ` +
      `${isOn ? "Attiva per spegnerla" : "Attiva per accenderla"}.`
    );
    button.querySelector(".lamp-state").textContent = isOn ? "1 · accesa" : "0 · spenta";
  }

  function updateResults() {
    const sequence = bits.join("");
    bitSequence.value = sequence;
    bitSequence.textContent = sequence;
    combinationValue.textContent = String(getCombinationCount(bits.length));
    decimalValue.textContent = String(getDecimalValue(bits));
    combinationResult.hidden = !showCombinations.checked;
    decimalResult.hidden = !showDecimal.checked;
  }

  function toggleLamp(index, button) {
    bits[index] = bits[index] === 1 ? 0 : 1;
    setButtonState(button, index, bits[index]);
    updateResults();
  }

  function createLampButton(index) {
    const button = document.createElement("button");
    const icon = document.createElement("span");
    const position = document.createElement("span");
    const state = document.createElement("span");

    button.type = "button";
    button.className = "lamp-button";
    icon.className = "bulb-icon";
    icon.setAttribute("aria-hidden", "true");
    position.className = "lamp-position";
    position.textContent = `Lampadina ${index + 1}`;
    state.className = "lamp-state";

    button.append(icon, position, state);
    setButtonState(button, index, 0);
    button.addEventListener("click", () => toggleLamp(index, button));
    return button;
  }

  function buildLamps() {
    const lampCount = normalizeLampCount(lampCountSelect.value);
    bits = Array(lampCount).fill(0);
    lampPanel.replaceChildren();
    lampPanel.style.setProperty("--lamp-count", String(lampCount));

    for (let index = 0; index < lampCount; index += 1) {
      lampPanel.append(createLampButton(index));
    }

    updateResults();
  }

  lampCountSelect.addEventListener("change", buildLamps);
  showCombinations.addEventListener("change", updateResults);
  showDecimal.addEventListener("change", updateResults);
  clearLamps.addEventListener("click", () => {
    bits.fill(0);
    lampPanel.querySelectorAll(".lamp-button").forEach((button, index) => {
      setButtonState(button, index, 0);
    });
    updateResults();
  });

  buildLamps();
})();
