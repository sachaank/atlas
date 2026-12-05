const stepList = document.querySelector(".steps");
const steps = [...stepList.querySelectorAll(".step")];
const events = [...document.querySelectorAll(".events .event")];
const controls = document.querySelector(".terminal-footer");
const advance = document.getElementById("advance");
const counter = document.getElementById("counter");
const count = number => String(number).padStart(2, "0");
let position = 0;

function show(index) {
  position = index;
  events.forEach((event, i) => { event.hidden = i !== index; });
  steps.forEach((step, i) => {
    if (i === index) step.setAttribute("aria-current", "step");
    else step.removeAttribute("aria-current");
  });
  counter.textContent = `${count(index + 1)} / ${count(events.length)}`;
  advance.textContent = index === events.length - 1 ? "Restart replay" : "Next event";
}

steps.forEach((step, index) => {
  step.addEventListener("click", () => show(index));
});
advance.addEventListener("click", () => show((position + 1) % events.length));
show(0);
stepList.hidden = false;
controls.hidden = false;
