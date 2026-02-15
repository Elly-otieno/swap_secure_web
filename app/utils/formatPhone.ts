export function formatKenyanPhone(input: string) {
  const digits = input.replace(/\D/g, "");

  const trimmed = digits.substring(0, 10);

  const length = trimmed.length;

  if (length <= 4) {
    return trimmed;
  }
  if (length <= 7) {
    return `${trimmed.slice(0, 4)} ${trimmed.slice(4)}`;
  }
  return `${trimmed.slice(0, 4)} ${trimmed.slice(4, 7)} ${trimmed.slice(7)}`;
}

export function isValidKenyanPhone(input: string) {
  const digits = input.replace(/\D/g, "");
  return /^(07|01)\d{8}$/.test(digits);
}
