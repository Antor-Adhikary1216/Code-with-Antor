import { firebaseAdminAuth } from "../config/firebaseAdmin.js";
import User from "../models/User.js";
import {
  createVerificationCode,
  hashVerificationCode,
  isVerificationCodeValid,
  OTP_MAX_ATTEMPTS,
  OTP_MAX_SENDS_PER_WINDOW,
  OTP_RESEND_COOLDOWN_MS,
  OTP_SEND_WINDOW_MS,
  OTP_TTL_MS,
  sendVerificationCodeEmail,
} from "../services/emailVerification.js";
import AppError from "../utils/AppError.js";

const verificationFields = [
  "+verificationCodeHash",
  "+verificationCodeExpiresAt",
  "+verificationLastSentAt",
  "+verificationAttemptsRemaining",
  "+verificationWindowStartedAt",
  "+verificationSendsInWindow",
].join(" ");

export async function sendVerificationCode(request, response) {
  const firebaseUser = request.firebaseUser;
  const authProvider = firebaseUser.firebase?.sign_in_provider || "password";

  if (firebaseUser.email_verified || authProvider === "google.com") {
    return response.json({ message: "This email address is already verified." });
  }

  const user = await findOrCreateUser(firebaseUser);
  const now = new Date();
  enforceSendLimits(user, now);

  const code = createVerificationCode();
  await sendVerificationCodeEmail({
    email: firebaseUser.email,
    displayName: firebaseUser.name,
    code,
  });

  updateCodeState(user, firebaseUser.uid, code, now);
  await user.save();

  return response.json({
    message: "A six-digit verification code has been sent to your email.",
    expiresInSeconds: OTP_TTL_MS / 1000,
  });
}

export async function confirmVerificationCode(request, response) {
  const firebaseUid = request.firebaseUser.uid;
  const user = await User.findOne({ firebaseUid }).select(verificationFields);

  if (!user?.verificationCodeHash) {
    throw new AppError("Request a new verification code first.", 400);
  }

  if (user.verificationCodeExpiresAt.getTime() < Date.now()) {
    clearCode(user);
    await user.save();
    throw new AppError("The verification code has expired.", 400);
  }

  if (user.verificationAttemptsRemaining <= 0) {
    throw new AppError("Too many attempts. Request a new code.", 429);
  }

  const isValid = isVerificationCodeValid(
    firebaseUid,
    request.body.code,
    user.verificationCodeHash,
  );

  if (!isValid) {
    user.verificationAttemptsRemaining -= 1;
    await user.save();
    throw new AppError(
      `Incorrect code. ${user.verificationAttemptsRemaining} attempts remaining.`,
      400,
    );
  }

  await firebaseAdminAuth.updateUser(firebaseUid, { emailVerified: true });

  user.emailVerified = true;
  user.emailVerifiedAt = new Date();
  clearCode(user);
  await user.save();

  return response.json({
    message: "Your email address is verified.",
    user: {
      firebaseUid: user.firebaseUid,
      email: user.email,
      displayName: user.displayName,
      emailVerified: user.emailVerified,
      emailVerifiedAt: user.emailVerifiedAt,
      role: user.role,
    },
  });
}

async function findOrCreateUser(firebaseUser) {
  let user = await User.findOne({ firebaseUid: firebaseUser.uid }).select(
    verificationFields,
  );

  if (!user) {
    user = new User({
      firebaseUid: firebaseUser.uid,
      email: firebaseUser.email,
      displayName: firebaseUser.name || "",
      authProvider: firebaseUser.firebase?.sign_in_provider || "password",
    });
  }

  return user;
}

function enforceSendLimits(user, now) {
  if (
    user.verificationLastSentAt &&
    now.getTime() - user.verificationLastSentAt.getTime() <
      OTP_RESEND_COOLDOWN_MS
  ) {
    throw new AppError("Wait 60 seconds before requesting another code.", 429);
  }

  const windowExpired =
    !user.verificationWindowStartedAt ||
    now.getTime() - user.verificationWindowStartedAt.getTime() >
      OTP_SEND_WINDOW_MS;

  if (windowExpired) {
    user.verificationWindowStartedAt = now;
    user.verificationSendsInWindow = 0;
  }

  if (user.verificationSendsInWindow >= OTP_MAX_SENDS_PER_WINDOW) {
    throw new AppError(
      "Too many verification emails. Try again in one hour.",
      429,
    );
  }
}

function updateCodeState(user, firebaseUid, code, now) {
  user.verificationCodeHash = hashVerificationCode(firebaseUid, code);
  user.verificationCodeExpiresAt = new Date(now.getTime() + OTP_TTL_MS);
  user.verificationLastSentAt = now;
  user.verificationAttemptsRemaining = OTP_MAX_ATTEMPTS;
  user.verificationSendsInWindow += 1;
}

function clearCode(user) {
  user.verificationCodeHash = null;
  user.verificationCodeExpiresAt = null;
  user.verificationAttemptsRemaining = 0;
}
