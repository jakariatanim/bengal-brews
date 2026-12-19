import crypto from "node:crypto";
import { NextResponse } from "next/server";
import { executeSql, getCloudflareD1 } from "@/lib/d1Adapter";
import { checkRateLimit } from "@/lib/rateLimit";

const MAX_UPLOAD_BYTES = 2 * 1024 * 1024; // 2 MB
const MAX_DATA_URI_BYTES = 250 * 1024; // 250 KB safe inline cap for Workers/D1
const ALLOWED_MIME = new Map<string, string>([
  ["image/jpeg", "jpg"],
  ["image/png", "png"],
  ["image/webp", "webp"],
]);

function getGravatarUrl(email: string): string {
  const hash = crypto
    .createHash("md5")
    .update(email.trim().toLowerCase())
    .digest("hex");
  return `https://www.gravatar.com/avatar/${hash}?s=150&d=404`;
}

export async function POST(request: Request) {
  try {
    const contentType = request.headers.get("content-type") ?? "";
    let authorName = "";
    let email = "";
    let ratingRaw = "";
    let comment = "";
    let photoFile: File | null = null;
    let useGravatar = false;
    let website = "";

    if (contentType.includes("multipart/form-data")) {
      const form = await request.formData();
      authorName = String(form.get("author_name") ?? "").trim();
      email = String(form.get("email") ?? "").trim();
      ratingRaw = String(form.get("rating") ?? "").trim();
      comment = String(form.get("comment") ?? "").trim();
      website = String(form.get("website") ?? "").trim();
      useGravatar = String(form.get("use_gravatar") ?? "") === "true";
      const fileEntry = form.get("photo");
      if (fileEntry instanceof File && fileEntry.size > 0) {
        photoFile = fileEntry;
      }
    } else {
      const body = (await request.json()) as {
        author_name?: string;
        email?: string;
        rating?: number | string;
        comment?: string;
        use_gravatar?: boolean;
        website?: string;
      };
      authorName = String(body.author_name ?? "").trim();
      email = String(body.email ?? "").trim();
      ratingRaw = String(body.rating ?? "").trim();
      comment = String(body.comment ?? "").trim();
      website = String(body.website ?? "").trim();
      useGravatar = Boolean(body.use_gravatar);
    }

    // Honeypot check
    if (website.length > 0) {
      return NextResponse.json(
        {
          ok: true,
          id: 0,
          message:
            "Thank you! Your review has been submitted and is pending admin approval.",
        },
        { status: 201 }
      );
    }

    const { allowed } = await checkRateLimit(request, "reviews", 5, 10 * 60 * 1000);
    if (!allowed) {
      return NextResponse.json(
        {
          ok: false,
          error: "Too many reviews submitted. Please wait a few minutes and try again.",
        },
        { status: 429 }
      );
    }

    const rating = Number(ratingRaw);
    if (!authorName || authorName.length < 2 || authorName.length > 80) {
      return NextResponse.json(
        { ok: false, error: "Please enter your name (2–80 characters)." },
        { status: 400 }
      );
    }
    if (!Number.isFinite(rating) || rating < 1 || rating > 5) {
      return NextResponse.json(
        { ok: false, error: "Please select a rating between 1 and 5." },
        { status: 400 }
      );
    }
    if (!comment || comment.length < 10 || comment.length > 600) {
      return NextResponse.json(
        {
          ok: false,
          error: "Please write a short review (10–600 characters).",
        },
        { status: 400 }
      );
    }

    let authorImage = "";

    if (photoFile) {
      const ext = ALLOWED_MIME.get(photoFile.type);
      if (!ext) {
        return NextResponse.json(
          { ok: false, error: "Only JPG, PNG, or WebP images are allowed." },
          { status: 400 }
        );
      }
      if (photoFile.size > MAX_UPLOAD_BYTES) {
        return NextResponse.json(
          { ok: false, error: "Image must be smaller than 2 MB." },
          { status: 400 }
        );
      }

      const d1 = await getCloudflareD1();
      const buffer = Buffer.from(await photoFile.arrayBuffer());

      if (d1) {
        if (buffer.byteLength <= MAX_DATA_URI_BYTES) {
          authorImage = `data:${photoFile.type};base64,${buffer.toString("base64")}`;
        } else {
          return NextResponse.json(
            {
              ok: false,
              error:
                "On live hosting, please upload a smaller profile photo (under 250 KB) or leave it blank to use Gravatar.",
            },
            { status: 400 }
          );
        }
      } else {
        const fs = await import("node:fs");
        const path = await import("node:path");
        const uploadDir = path.join(
          process.cwd(),
          "public",
          "images",
          "reviews",
          "uploads"
        );
        fs.mkdirSync(uploadDir, { recursive: true });
        const filename = `review-${Date.now()}-${crypto.randomBytes(6).toString("hex")}.${ext}`;
        fs.writeFileSync(path.join(uploadDir, filename), buffer);
        authorImage = `/images/reviews/uploads/${filename}`;
      }
    } else if (
      useGravatar &&
      email &&
      /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      authorImage = getGravatarUrl(email);
    }

    const normalizedRating = Math.round(rating * 2) / 2;
    const { lastInsertId } = await executeSql(
      "INSERT INTO customer_reviews (author_name, author_image, rating, comment, status, is_demo, show_on_home) VALUES (?, ?, ?, ?, 'pending', 0, 0)",
      [authorName, authorImage, normalizedRating, comment]
    );

    return NextResponse.json(
      {
        ok: true,
        id: lastInsertId,
        message:
          "Thank you! Your review has been submitted and is pending admin approval.",
      },
      { status: 201 }
    );
  } catch (err) {
    console.error("[POST /api/reviews] Error:", err);
    return NextResponse.json(
      {
        ok: false,
        error: "Could not submit review right now. Please try again.",
      },
      { status: 500 }
    );
  }
}
