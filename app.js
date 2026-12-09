(() => {
  const buttons = Array.from(document.querySelectorAll(".toc button[data-section]"));
  const panels = Array.from(document.querySelectorAll("main .panel"));

  function show(id) {
    for (const panel of panels) {
      const match = panel.id === id;
      panel.hidden = !match;
      panel.classList.toggle("is-visible", match);
    }
    for (const button of buttons) {
      button.classList.toggle("is-active", button.dataset.section === id);
    }
    const active = document.getElementById(id);
    if (active) active.focus({ preventScroll: true });
    history.replaceState(null, "", `#${id}`);
  }

  for (const button of buttons) {
    button.addEventListener("click", () => show(button.dataset.section));
  }

  const initial = (location.hash || "#summary").slice(1);
  const known = panels.some((panel) => panel.id === initial) ? initial : "summary";
  show(known);
})();
