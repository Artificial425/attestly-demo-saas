import { NextResponse, type NextRequest } from "next/server";
import { auth } from "@clerk/nextjs/server";
import { z } from "zod";
import { summariseTicket } from "@/lib/ai";
import { sendTicketReply } from "@/lib/email";
import { reportError } from "@/lib/errors";

const NewTicket = z.object({
  subject: z.string().min(1).max(200),
  body: z.string().min(1).max(8000),
});

export async function POST(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) return new NextResponse("unauthorized", { status: 401 });

  try {
    const json = await req.json();
    const parsed = NewTicket.parse(json);
    const ai = await summariseTicket(parsed.body);

    await sendTicketReply({
      to: "team@helpdesk.example",
      subject: `New ticket: ${parsed.subject}`,
      text: `From user ${userId}\n\n${ai.summary}`,
    });

    return NextResponse.json({ ok: true, summary: ai.summary });
  } catch (err) {
    reportError(err, { route: "POST /api/tickets" });
    return new NextResponse("error", { status: 500 });
  }
}
