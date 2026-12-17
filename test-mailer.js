import { verifyMailerConnection } from "./src/config/mailer.js";

try {
  await verifyMailerConnection();
  console.log("Email server connection successful!");
} catch (error) {
  console.error("Email connection failed:", error.message);
}
