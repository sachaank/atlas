const events = [
  {
    tag: "QUOTE · DELIVERED",
    title: "Show the exact offer.",
    body: "The agent delivers a quote that records the ticket, price, and expiry. The offer becomes the reference for the next step."
  },
  {
    tag: "CONSENT · RECORDED",
    title: "Tie approval to the offer.",
    body: "The customer explicitly accepts the delivered offer. The sandbox records approval for that quote before the agent attempts to confirm an order."
  },
  {
    tag: "RECOVERY · RECONCILED",
    title: "Find the order before retrying.",
    body: "The confirmation response is lost. During recovery, the agent checks the sandbox and finds the original order, so it avoids creating a second one."
  },
  {
    tag: "RECEIPT · VERIFIED",
    title: "Connect the dots.",
    body: "The trace links the delivered quote, the approval, and the sandbox’s order record. A reviewer can follow why the sale counts."
  }
];

const steps = [...document.querySelectorAll(".step")];
const advance = document.getElementById("advance");
const tag = document.getElementById("event-tag");
const title = document.getElementById("event-title");
const body = document.getElementById("event-body");
const counter = document.getElementById("counter");
const count = number => String(number).padStart(2, "0");
let position = 0;

function show(index) {
  position = index;
  const event = events[index];
  tag.textContent = event.tag;
  title.textContent = event.title;
  body.textContent = event.body;
  counter.textContent = `${count(index + 1)} / ${count(events.length)}`;
  advance.textContent = index === events.length - 1 ? "Restart replay" : "Next event";
  steps.forEach((step, i) => {
    if (i === index) step.setAttribute("aria-current", "step");
    else step.removeAttribute("aria-current");
  });
}

steps.forEach((step, index) => {
  step.addEventListener("click", () => show(index));
});
advance.addEventListener("click", () => show((position + 1) % events.length));
