/* Deterministic teaching illustrations. These do not run a model or reproduce a training experiment. */
(() => {
  "use strict";
  const modes = document.querySelector("[data-mode-illustration]");
  if (modes) {
    let concentrated = true;
    const draws = modes.querySelector("input");
    const buttons = modes.querySelectorAll("button");
    const bars = modes.querySelectorAll(".research-bar");
    const output = modes.querySelector("output");
    const render = () => {
      const n = Number(draws.value);
      const p = concentrated ? [0.97, 0.006, 0.006, 0.006, 0.006, 0.006] : Array(6).fill(1 / 6);
      const distinct = p.reduce((sum, probability) => sum + 1 - (1 - 0.9 * probability) ** n, 0);
      bars.forEach((bar, i) => {
        bar.style.height = `${p[i] * 100}%`;
        bar.querySelector("span").textContent = `${String.fromCharCode(65 + i)}: ${(p[i] * 100).toFixed(1)}%`;
      });
      buttons.forEach((button) => button.setAttribute("aria-pressed", String((button.dataset.distribution === "concentrated") === concentrated)));
      modes.querySelector("[data-draw-count]").textContent = n;
      output.textContent = `${n} attempts: ${distinct.toFixed(2)} expected distinct correct modes. Expected correct answers: ${(0.9 * n).toFixed(
        1
      )}. Accuracy stays at 90% in both toy distributions.`;
    };
    buttons.forEach((button) =>
      button.addEventListener("click", () => {
        concentrated = button.dataset.distribution === "concentrated";
        render();
      })
    );
    draws.addEventListener("input", render);
    render();
  }
  const policies = document.querySelector("[data-policy-illustration]");
  if (policies) {
    const slider = policies.querySelector("input");
    const output = policies.querySelector("output");
    const render = () => {
      const weight = Number(slider.value) / 100;
      const a = 0.9 * (1 - weight) + 0.5 * weight;
      const b = 0.1 * (1 - weight) + 0.5 * weight;
      const kl = a * Math.log(a / b) + (1 - a) * Math.log((1 - a) / (1 - b));
      output.textContent = `Action A: run 1 ${(100 * a).toFixed(0)}%, run 2 ${(100 * b).toFixed(0)}%. KL(run 1 ‖ run 2): ${Math.max(0, kl).toFixed(
        3
      )} nats. Shared-prior weight: ${slider.value}%.`;
    };
    slider.addEventListener("input", render);
    render();
  }
  const forecasts = document.querySelector("[data-forecast-illustration]");
  if (forecasts) {
    const slider = forecasts.querySelector("input");
    const buttons = forecasts.querySelectorAll("button");
    const updates = {
      supporting: { likelihood: 3, label: "Inspection passes", effect: "The supporting update raises the forecast." },
      opposing: { likelihood: 1 / 3, label: "Construction delayed", effect: "The opposing update lowers the forecast." },
      irrelevant: { likelihood: 1, label: "New logo", effect: "The irrelevant update leaves the forecast unchanged." },
    };
    let evidence = "supporting";
    const render = () => {
      const prior = Number(slider.value) / 100;
      const update = updates[evidence];
      const posterior = (update.likelihood * prior) / (1 - prior + update.likelihood * prior);
      forecasts.querySelector("[data-prior-label]").textContent = `${slider.value}%`;
      forecasts.querySelector(".forecast-fill").style.width = `${posterior * 100}%`;
      forecasts.querySelector(".forecast-start").style.left = `${prior * 100}%`;
      forecasts.querySelector("output").textContent = `${update.label}: ${slider.value}% → ${(posterior * 100).toFixed(1)}%. ${update.effect}`;
      buttons.forEach((button) => button.setAttribute("aria-pressed", String(button.dataset.evidence === evidence)));
    };
    buttons.forEach((button) =>
      button.addEventListener("click", () => {
        evidence = button.dataset.evidence;
        render();
      })
    );
    slider.addEventListener("input", render);
    render();
  }
})();
