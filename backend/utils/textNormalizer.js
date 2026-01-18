module.exports = function normalizeText(text) {
  if (!text) return "";

  return text
    // Fix missing spaces between words
    .replace(/([a-z])([A-Z])/g, "$1 $2")

    // Fix words stuck to numbers
    .replace(/([a-zA-Z])(\d)/g, "$1 $2")
    .replace(/(\d)([a-zA-Z])/g, "$1 $2")

    // Replace multiple spaces with one
    .replace(/\s+/g, " ")

    // Clean weird characters
    .replace(/[^\x20-\x7E\n]/g, "")

    .trim();
};
