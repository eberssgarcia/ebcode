const iconPaths = {
  code: "M8 6L2 12l6 6M16 6l6 6-6 6M14 3l-4 18",
  shield: "M12 2l9 4v6q0 6-9 10Q3 18 3 12V6zM8 12l3 3 5-6",
  network: "M6 5h12v6H6zM12 11v4M5 15h14M5 15v5M19 15v5M12 15v5",
  chip: "M5 5h14v14H5zM9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3",
  checklist: "M4 4h16v17H4zM8 9l1 1 2-3M14 9h3M8 15l1 1 2-3M14 15h3",
  team: "M15 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21q0-6 8-6t8 6M18 5q6 3 0 6M19 15q4 1 4 5",
  degree: "M1 8l11-5 11 5-11 5zM5 10v7q7 6 14 0v-7M22 9v8",
  certificate: "M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M8 15l-1 7 5-3 5 3-1-7M9 9l2 2 4-4",
  book: "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  arrow: "M5 19L19 5M6 5h13v13",
};

function icon(name) {
  return `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">
    <path d="${iconPaths[name]}"/>
  </svg>`;
}

function symbol(name) {
  return `<span class="symbol">${icon(name)}</span>`;
}
