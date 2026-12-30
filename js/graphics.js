const icons = [
  "M8 6L2 12l6 6M16 6l6 6-6 6M14 3l-4 18",
  "M12 2l9 4v6q0 6-9 10Q3 18 3 12V6zM8 12l3 3 5-6",
  "M6 5h12v6H6zM12 11v4M5 15h14M5 15v5M19 15v5M12 15v5",
  "M5 5h14v14H5zM9 9h6v6H9zM9 2v3M15 2v3M9 19v3M15 19v3M2 9h3M2 15h3M19 9h3M19 15h3",
  "M4 4h16v17H4zM8 9l1 1 2-3M14 9h3M8 15l1 1 2-3M14 15h3",
  "M15 8a4 4 0 1 1-8 0 4 4 0 1 1 8 0M3 21q0-6 8-6t8 6M18 5q6 3 0 6M19 15q4 1 4 5",
  "M1 8l11-5 11 5-11 5zM5 10v7q7 6 14 0v-7M22 9v8",
  "M19 9a7 7 0 1 1-14 0 7 7 0 1 1 14 0M8 15l-1 7 5-3 5 3-1-7M9 9l2 2 4-4",
  "M12 6Q7 3 2 5v14q5-2 10 1 5-3 10-1V5q-5-2-10 1v14",
  "M5 19L19 5M6 5h13v13",
];
const icon = (i) =>
  `<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"><path d="${icons[i]}"/></svg>`;
const symbol = (i) => '<span class="symbol">' + icon(i) + "</span>";
function visual(j) {
  const lines = [
    '<rect x="96" y="32" width="168" height="104" rx="10"/><path d="M96 57h168M108 45h6m6 0h6m6 0h6m-12 33h62m-62 17h33m-33 17h46"/><circle cx="237" cy="112" r="30" fill="#eee7ff"/><path d="M222 112l10 10 18-21"/>',
    '<path d="M106 85h148M180 41v88"/>' +
      [
        [87, 85],
        [273, 85],
        [180, 34],
        [180, 136],
      ]
        .map(([x, y]) => `<circle cx="${x}" cy="${y}" r="13"/>`)
        .join("") +
      '<rect x="137" y="60" width="86" height="50" rx="12" fill="#ddffae"/><text x="180" y="93" font-family="monospace" font-size="23" stroke="none" fill="currentColor" text-anchor="middle">{API}</text>',
    '<path d="M65 125h230M65 125V39M81 104l43-34 35 18 43-50 32 28 45-25"/>' +
      [24, 38, 17, 46, 29, 52, 61]
        .map(
          (v, i) =>
            `<path stroke-width="10" opacity=".4" d="M${100 + i * 29} 119v-${v}"/>`,
        )
        .join(""),
  ];
  return `<div class="art" aria-hidden="true"><svg viewBox="0 0 360 170" fill="none" stroke="currentColor" stroke-width="3" stroke-linejoin="round">${lines[j % 3]}</svg></div>`;
}
