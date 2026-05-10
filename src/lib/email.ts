import { Resend } from "resend";

const resend = new Resend(process.env.RESEND_API_KEY);

/**
 * Transactional email path. We send ticket-replies, weekly digests,
 * and password-reset codes through Resend.
 */
export async function sendTicketReply(args: {
  to: string;
  subject: string;
  text: string;
}) {
  return resend.emails.send({
    from: "Helpdesk AI <hello@helpdesk.example>",
    to: args.to,
    subject: args.subject,
    text: args.text,
  });
}
