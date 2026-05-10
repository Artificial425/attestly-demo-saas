import twilio from "twilio";

const client = twilio(
  process.env.TWILIO_ACCOUNT_SID,
  process.env.TWILIO_AUTH_TOKEN,
);

/**
 * Two-factor SMS. We do not store the phone number on the message
 * record — only on the user record (see lib/db/schema.ts).
 */
export async function sendVerificationCode(phoneNumber: string, code: string) {
  return client.messages.create({
    to: phoneNumber,
    from: process.env.TWILIO_FROM ?? "",
    body: `Your Helpdesk AI verification code is ${code}`,
  });
}
