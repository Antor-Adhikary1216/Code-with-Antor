export function validateVerificationCode(input) {
  if (!/^\d{6}$/.test(input.code || "")) {
    return ["Verification code must contain exactly 6 digits."];
  }

  return [];
}
