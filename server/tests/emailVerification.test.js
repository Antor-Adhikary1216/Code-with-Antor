import { afterAll, beforeAll, describe, expect, it } from "vitest";
import {
  createVerificationCode,
  hashVerificationCode,
  isVerificationCodeValid,
} from "../src/services/emailVerification.js";
import { validateVerificationCode } from "../src/validators/authValidators.js";

const originalSecret = process.env.OTP_HMAC_SECRET;

describe("six-digit email verification", () => {
  beforeAll(() => {
    process.env.OTP_HMAC_SECRET = "test-only-hmac-secret";
  });

  afterAll(() => {
    if (originalSecret === undefined) {
      delete process.env.OTP_HMAC_SECRET;
    } else {
      process.env.OTP_HMAC_SECRET = originalSecret;
    }
  });

  it("creates a six-digit numeric code", () => {
    expect(createVerificationCode()).toMatch(/^\d{6}$/);
  });

  it("hashes and safely validates the correct code", () => {
    const codeHash = hashVerificationCode("firebase-user", "123456");

    expect(
      isVerificationCodeValid("firebase-user", "123456", codeHash),
    ).toBe(true);
    expect(
      isVerificationCodeValid("firebase-user", "654321", codeHash),
    ).toBe(false);
  });

  it("rejects malformed verification input", () => {
    expect(validateVerificationCode({ code: "12345" })).toHaveLength(1);
    expect(validateVerificationCode({ code: "123456" })).toHaveLength(0);
  });
});
