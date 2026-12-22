const ENTITIES = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };

/** Makes user text safe inside an HTML email or a Telegram message. */
const escapeHtml = (value = "") =>
  String(value).replace(/[&<>"']/g, (char) => ENTITIES[char]);

const isText = (value) => typeof value === "string" && value.trim() !== "";

module.exports = { escapeHtml, isText };
