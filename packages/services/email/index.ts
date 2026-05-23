import nodemailer from "nodemailer";
import { env } from "../env";
import { getPasswordResetEmailTemplate, getVerificationEmailTemplate } from "./tempelate";
import type {
  SendPasswordResetEmailInputType,
  SendVerificationEmailInputType,
} from "./model";

const transporter = nodemailer.createTransport({
  host: env.SMTP_HOST,
  port: Number(env.SMTP_PORT) || 587,
  auth:
    env.SMTP_USER && env.SMTP_PASS
      ? { user: env.SMTP_USER, pass: env.SMTP_PASS }
      : undefined,
});

async function sendEmail(to: string, subject: string, html: string): Promise<void> {
  await transporter.sendMail({
    from: `"${env.SMTP_FROM_NAME}" <${env.SMTP_FROM_EMAIL}>`,
    to,
    subject,
    html,
  });
}

export async function sendVerificationEmail({
  email,
  token,
}: SendVerificationEmailInputType): Promise<void> {
  const url = `${env.FRONTEND_URL}/verify-email?token=${token}`;
  await sendEmail(
    email,
    "Verify your email",
    getVerificationEmailTemplate(url)
  );
}

export async function sendPasswordResetEmail({
  email,
  token,
}: SendPasswordResetEmailInputType): Promise<void> {
  const url = `${env.FRONTEND_URL}/reset-password?token=${token}`;
  await sendEmail(
    email,
    "Reset your password",
    getPasswordResetEmailTemplate(url)
  );
}