import { NextResponse } from "next/server";
import { getCloudflareD1 } from "@/lib/d1Adapter";
import { checkRateLimit } from "@/lib/rateLimit";

interface ContactPayload {
  name?: string;
  email?: string;
  subject?: string;
  message?: string;
  website?: string; // honeypot
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as ContactPayload;

    // Honeypot check: bots filling hidden field get a silent 200 without storing spam
    if (body.website && body.website.trim().length > 0) {
      return NextResponse.json({
        ok: true,
        id: 0,
        message: "Thank you! Your message has been sent.",
      });
    }

    const { allowed } = await checkRateLimit(request, "contact", 5, 10 * 60 * 1000);
    if (!allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many messages sent. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    const name = body.name?.trim() ?? "";
    const email = body.email?.trim() ?? "";
    const subject = body.subject?.trim() ?? "";
    const message = body.message?.trim() ?? "";

    if (!name || !email || !subject || !message) {
      return NextResponse.json(
        { ok: false, error: "Please fill in all required fields." },
        { status: 400 }
      );
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json(
        { ok: false, error: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    const d1 = await getCloudflareD1();
    let insertedId = 0;

    if (d1) {
      const result = await d1
        .prepare(
          "INSERT INTO contact_messages (name, email, subject, message, status) VALUES (?, ?, ?, ?, 'unread')"
        )
        .bind(name, email, subject, message)
        .run();
      insertedId = Number(result.meta?.last_row_id ?? 0);
    } else {
      const { getDb } = await import("@/lib/db");
      const db = getDb();
      const result = db
        .prepare(
          "INSERT INTO contact_messages (name, email, subject, message, status) VALUES (?, ?, ?, ?, 'unread')"
        )
        .run(name, email, subject, message);
      insertedId = Number(result.lastInsertRowid);
    }

    return NextResponse.json({
      ok: true,
      id: insertedId,
      message: "Thank you! Your message has been sent.",
    });
  } catch (err) {
    console.error("[POST /api/contact] Error:", err);
    return NextResponse.json(
      { ok: false, error: "Could not send your message. Please try again." },
      { status: 500 }
    );
  }
}
