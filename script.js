const form = document.querySelector("#bmi-form");
const resultCard = document.querySelector("#result");
const heightInput = document.querySelector("#height");
const weightInput = document.querySelector("#weight");
const ageInput = document.querySelector("#age");
const unitButtons = [...document.querySelectorAll(".unit-option")];
let unitSystem = "metric";

const fields = {
  height: { input: heightInput, error: document.querySelector("#height-error"), label: "Height" },
  weight: { input: weightInput, error: document.querySelector("#weight-error"), label: "Weight" },
  age: { input: ageInput, error: document.querySelector("#age-error"), label: "Age", optional: true },
};

function fieldError(field, message) {
  field.input.closest(".field").classList.toggle("has-error", Boolean(message));
  field.input.setAttribute("aria-invalid", String(Boolean(message)));
  field.error.textContent = message || "";
}

function validate() {
  let valid = true;
  for (const [key, field] of Object.entries(fields)) {
    const raw = field.input.value.trim();
    let message = "";
    if (!raw && !field.optional) message = `Please enter your ${field.label.toLowerCase()}.`;
    else if (raw) {
      const value = Number(raw);
      const limits = key === "height"
        ? (unitSystem === "metric" ? [50, 300] : [20, 120])
        : key === "weight"
          ? (unitSystem === "metric" ? [10, 500] : [22, 1100])
          : [1, 120];
      if (!Number.isFinite(value) || value <= 0) message = `${field.label} must be greater than zero.`;
      else if (value < limits[0] || value > limits[1]) message = `Enter a ${field.label.toLowerCase()} between ${limits[0]} and ${limits[1]}${key === "height" ? (unitSystem === "metric" ? " cm" : " in") : key === "weight" ? (unitSystem === "metric" ? " kg" : " lb") : ""}.`;
      else if (key === "age" && !Number.isInteger(value)) message = "Please enter your age as a whole number.";
    }
    fieldError(field, message);
    if (message) valid = false;
  }
  return valid;
}

for (const field of Object.values(fields)) {
  field.input.addEventListener("input", () => {
    if (field.input.closest(".field").classList.contains("has-error")) validate();
  });
  field.input.addEventListener("change", () => {
    if (field.input.closest(".field").classList.contains("has-error")) validate();
  });
}

function switchUnits(nextSystem) {
  if (nextSystem === unitSystem) return;
  const height = Number(heightInput.value);
  const weight = Number(weightInput.value);
  if (heightInput.value) heightInput.value = (nextSystem === "us" ? height / 2.54 : height * 2.54).toFixed(1).replace(/\.0$/, "");
  if (weightInput.value) weightInput.value = (nextSystem === "us" ? weight * 2.20462 : weight / 2.20462).toFixed(1).replace(/\.0$/, "");
  unitSystem = nextSystem;
  document.querySelector("#height-unit").textContent = nextSystem === "metric" ? "cm" : "in";
  document.querySelector("#weight-unit").textContent = nextSystem === "metric" ? "kg" : "lb";
  heightInput.placeholder = nextSystem === "metric" ? "e.g. 165" : "e.g. 65";
  weightInput.placeholder = nextSystem === "metric" ? "e.g. 60" : "e.g. 132";
  heightInput.min = nextSystem === "metric" ? "50" : "20";
  heightInput.max = nextSystem === "metric" ? "300" : "120";
  weightInput.min = nextSystem === "metric" ? "10" : "22";
  weightInput.max = nextSystem === "metric" ? "500" : "1100";
  unitButtons.forEach((button) => {
    const active = button.dataset.unit === nextSystem;
    button.classList.toggle("is-active", active);
    button.setAttribute("aria-pressed", String(active));
  });
  for (const field of Object.values(fields)) fieldError(field, "");
  if (!resultCard.hidden && heightInput.value && weightInput.value) calculate(false);
}

unitButtons.forEach((button) => button.addEventListener("click", () => switchUnits(button.dataset.unit)));

function categoryFor(bmi) {
  if (bmi < 18.5) return { key: "under", label: "Below healthy range", detail: "Your BMI is below the standard healthy range.", marker: 10 };
  if (bmi < 25) return { key: "normal", label: "Healthy range", detail: "Your BMI is within the standard healthy range.", marker: 37 };
  if (bmi < 30) return { key: "over", label: "Above healthy range", detail: "Your BMI is above the standard healthy range.", marker: 65 };
  return { key: "obese", label: "Well above healthy range", detail: "Your BMI is in a higher range. Consider discussing it with a clinician.", marker: 90 };
}

function calculate(shouldScroll = true) {
  const heightCm = Number(heightInput.value) * (unitSystem === "us" ? 2.54 : 1);
  const weightKg = Number(weightInput.value) * (unitSystem === "us" ? 0.45359237 : 1);
  const age = Number(ageInput.value);
  const heightMeters = heightCm / 100;
  const bmi = weightKg / (heightMeters * heightMeters);
  if (!Number.isFinite(bmi)) return;
  const category = categoryFor(bmi);
  resultCard.className = `result-card category-${category.key}`;
  document.querySelector("#bmi-value").textContent = bmi.toFixed(1);
  document.querySelector("#result-label").textContent = category.label;
  document.querySelector("#result-detail").textContent = category.detail;
  document.querySelector("#scale-marker").style.left = `${category.marker}%`;
  const minKg = 18.5 * heightMeters * heightMeters;
  const maxKg = 24.9 * heightMeters * heightMeters;
  const range = unitSystem === "us"
    ? `${(minKg * 2.20462).toFixed(1)}–${(maxKg * 2.20462).toFixed(1)} lb`
    : `${minKg.toFixed(1)}–${maxKg.toFixed(1)} kg`;
  document.querySelector("#healthy-range-value").textContent = range;
  document.querySelector("#age-notice").hidden = !age || age >= 18;
  resultCard.hidden = false;
  if (shouldScroll) resultCard.scrollIntoView({ behavior: "smooth", block: "center" });
}

form.addEventListener("submit", (event) => {
  event.preventDefault();
  if (!validate()) {
    form.querySelector('[aria-invalid="true"]')?.focus();
    return;
  }
  calculate();
});

document.querySelector("#reset-button").addEventListener("click", () => {
  form.reset();
  for (const field of Object.values(fields)) fieldError(field, "");
  resultCard.hidden = true;
  heightInput.focus();
});
