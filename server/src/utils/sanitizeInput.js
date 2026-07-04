export function sanitizeText(value) {
  if (typeof value !== "string") {
    return value;
  }

  return value.trim().replace(/[<>]/g, "");
}

export function sanitizeFields(input, fields) {
  return fields.reduce((cleanInput, field) => {
    cleanInput[field] = sanitizeText(input[field]);
    return cleanInput;
  }, {});
}
