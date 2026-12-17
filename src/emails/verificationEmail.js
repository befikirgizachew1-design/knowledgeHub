export const verificationEmailTemplate = (name, verificationUrl) => {
  return `
    <!DOCTYPE html>
    <html>
      <head>
        <meta charset="UTF-8">
        <title>Verify your KnowledgeHub account</title>
      </head>

      <body>
        <h2>Hello ${name},</h2>

        <p>
          Thank you for registering with KnowledgeHub.
        </p>

        <p>
          Please click the link below to verify your email address:
        </p>

        <a href="${verificationUrl}">
          Verify My Email
        </a>

        <p>
          If you did not create this account, you can ignore this email.
        </p>

        <p>
          Thank you,<br>
          KnowledgeHub Team
        </p>
      </body>
    </html>
  `;
};
