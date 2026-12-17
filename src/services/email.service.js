import transporter from "../config/mailer.js";
import { env } from "../config/env.js";
import ApiError from "../utils/ApiError.js";
import { verificationEmailTemplate } from "../emails/verificationEmail.js";

export const sendEmail = async ({ to, subject, html }) => {
  if (!env.SMTP_HOST || !env.SMTP_USER || !env.SMTP_PASS || !env.EMAIL_FROM) {
    throw new ApiError(500, "Email service is not configured");
  }

  try {
    const result = await transporter.sendMail({
      from: env.EMAIL_FROM,
      to,
      subject,
      html,
    });

    return {
      messageId: result.messageId,
      accepted: result.accepted,
    };
  } catch (error) {
    throw new ApiError(500, "Unable to send email");
  }
};


export const sendVerificationEmail = async (email, name, verificationUrl) => {
  const html = verificationEmailTemplate(name, verificationUrl);

  return sendEmail({
    to: email,
    subject: "Verify your KnowledgeHub account",
    html,
  });
};

