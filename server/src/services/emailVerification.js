import {
  createHmac,
  randomInt,
  timingSafeEqual,
} from "node:crypto";
import nodemailer from "nodemailer";
import AppError from "../utils/AppError.js";

export const OTP_TTL_MS = 10 * 60 * 1000;
export const OTP_RESEND_COOLDOWN_MS = 60 * 1000;
export const OTP_MAX_ATTEMPTS = 5;
export const OTP_MAX_SENDS_PER_WINDOW = 5;
export const OTP_SEND_WINDOW_MS = 60 * 60 * 1000;

export const isEmailVerificationConfigured = Boolean(
  process.env.SMTP_USER &&
    process.env.SMTP_APP_PASSWORD &&
    process.env.OTP_HMAC_SECRET,
);

const smtpPort = Number(process.env.SMTP_PORT) || 465;
const transporter = isEmailVerificationConfigured
  ? nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port: smtpPort,
      secure: smtpPort === 465,
      auth: {
        user: process.env.SMTP_USER,
        pass: process.env.SMTP_APP_PASSWORD,
      },
    })
  : null;

export function createVerificationCode() {
  return randomInt(100000, 1000000).toString();
}

export function hashVerificationCode(firebaseUid, code) {
  const secret = process.env.OTP_HMAC_SECRET;

  if (!secret) {
    throw new AppError("Email verification is not configured.", 503);
  }

  return createHmac("sha256", secret)
    .update(`${firebaseUid}:${code}`)
    .digest("hex");
}

export function isVerificationCodeValid(firebaseUid, code, expectedHash) {
  const actualHash = hashVerificationCode(firebaseUid, code);
  const actualBuffer = Buffer.from(actualHash, "hex");
  const expectedBuffer = Buffer.from(expectedHash, "hex");

  return (
    actualBuffer.length === expectedBuffer.length &&
    timingSafeEqual(actualBuffer, expectedBuffer)
  );
}

export async function sendVerificationCodeEmail({
  email,
  displayName,
  code,
}) {
  if (!transporter) {
    throw new AppError(
      "Email delivery is not configured. Add the SMTP settings to server/.env.",
      503,
    );
  }

  const safeName = escapeHtml(displayName || "there");

  await transporter.sendMail({
    from:
      process.env.EMAIL_FROM ||
      `"Code with Antor" <${process.env.SMTP_USER}>`,
    to: email,
    subject: `${code} is your Code with Antor verification code`,
    text: `Hello ${displayName || "there"}, your verification code is ${code}. It expires in 10 minutes.`,
    html: `
      <div style="font-family:Arial,sans-serif;max-width:520px;margin:auto;padding:32px;color:#111114">
        <p style="font-size:14px">Hello ${safeName},</p>
        <h1 style="font-size:26px;margin:20px 0 8px">Verify your email</h1>
        <p style="color:#68686f;line-height:1.6">Enter this six-digit code on the website:</p>
        <div style="margin:28px 0;padding:20px;background:#c9ff57;font-size:34px;font-weight:800;letter-spacing:10px;text-align:center">${code}</div>
        <p style="color:#68686f;font-size:13px">This code expires in 10 minutes. If you did not request it, you can ignore this email.</p>
      </div>
    `,
  });
}

export async function verifyEmailTransport() {
  if (!transporter) {
    return false;
  }

  await transporter.verify();
  return true;
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
