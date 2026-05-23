export function getVerificationEmailTemplate(url: string): string {
  return `
    <!DOCTYPE html>
    <html>
      <body style="font-family: sans-serif; padding: 24px;">
        <h2>Verify your email</h2>
        <p>Thanks for signing up! Click the button below to verify your email address.</p>
        <a href="${url}" style="
          display: inline-block;
          padding: 12px 24px;
          background-color: #000;
          color: #fff;
          text-decoration: none;
          border-radius: 6px;
          margin-top: 16px;
        ">
          Verify Email
        </a>
        <p style="margin-top: 24px; color: #666; font-size: 14px;">
          This link expires in 24 hours. If you did not sign up, ignore this email.
        </p>
      </body>
    </html>
  `;
}

export function getPasswordResetEmailTemplate(url: string): string {
  return `
    <!DOCTYPE html>
    <html>
      <body style="font-family: sans-serif; padding: 24px;">
        <h2>Reset your password</h2>
        <p>We received a request to reset your password. Click the button below to choose a new one.</p>
        <a href="${url}" style="
          display: inline-block;
          padding: 12px 24px;
          background-color: #000;
          color: #fff;
          text-decoration: none;
          border-radius: 6px;
          margin-top: 16px;
        ">
          Reset Password
        </a>
        <p style="margin-top: 24px; color: #666; font-size: 14px;">
          This link expires in 1 hour. If you did not request a password reset, ignore this email.
        </p>
      </body>
    </html>
  `;
}