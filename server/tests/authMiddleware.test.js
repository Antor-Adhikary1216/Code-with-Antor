import { describe, expect, it, vi } from "vitest";
import {
  requireAdmin,
  requireVerifiedEmail,
} from "../src/middleware/authMiddleware.js";

describe("authentication authorization middleware", () => {
  it("allows a verified Firebase account", () => {
    const next = vi.fn();

    requireVerifiedEmail(
      { firebaseUser: { email_verified: true } },
      {},
      next,
    );

    expect(next).toHaveBeenCalledWith();
  });

  it("blocks an unverified Firebase account", () => {
    const next = vi.fn();

    requireVerifiedEmail(
      { firebaseUser: { email_verified: false } },
      {},
      next,
    );

    expect(next.mock.calls[0][0].statusCode).toBe(403);
  });

  it("requires the Firebase admin claim", () => {
    const next = vi.fn();

    requireAdmin({ firebaseUser: { admin: false } }, {}, next);

    expect(next.mock.calls[0][0].statusCode).toBe(403);
  });
});
