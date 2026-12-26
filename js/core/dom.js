// Small helpers every screen uses.

// Finds one element on the page, the way document.querySelector does.
export const $ = (sel) => document.querySelector(sel);

// Makes any words safe to put inside HTML, so what people type can never run as code.
export const esc = (s) =>
  String(s).replace(
    /[&<>"']/g,
    (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c],
  );

// Picks one item from a list at random.
export const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
