// Small helpers every screen uses.

export const $ = (sel) => document.querySelector(sel);
export const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );

/* ---------- Greeting & one-year pace ---------- */
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
