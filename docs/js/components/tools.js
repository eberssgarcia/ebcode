function updateToolsButton() {
  const paused = $(".rail").classList.contains("paused");
  const button = $(".rail button");
  button.ariaLabel = translate(
    paused ? "Reanudar herramientas|Resume tools" : "Pausar herramientas|Pause tools",
  );
  const path = paused ? "M5 2l13 8-13 8z" : "M4 3h4v14H4zM12 3h4v14h-4z";
  button.innerHTML = `<svg viewBox="0 0 20 20" aria-hidden="true"><path d="${path}"/></svg>`;
}

function initTools() {
  const copy = $(".tools").cloneNode(true);
  copy.setAttribute("aria-hidden", "true");
  $(".belt").append(copy);
  $(".rail button").onclick = () => {
    $(".rail").classList.toggle("paused");
    updateToolsButton();
  };
}
