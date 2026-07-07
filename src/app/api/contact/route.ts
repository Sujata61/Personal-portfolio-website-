import { NextResponse } from "next/server";

const requiredFields = ["name", "phone", "email", "businessName", "service", "message"];

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

export async function POST(request: Request) {
  try {
    const body = await request.json();

    for (const field of requiredFields) {
      if (typeof body[field] !== "string" || body[field].trim().length === 0) {
        return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
      }
    }

    if (!isEmail(body.email)) {
      return NextResponse.json({ error: "Please enter a valid email address." }, { status: 400 });
    }

    if (body.phone.replace(/\D/g, "").length < 7) {
      return NextResponse.json({ error: "Please enter a valid phone number." }, { status: 400 });
    }

    const submission = {
      name: body.name.trim(),
      phone: body.phone.trim(),
      email: body.email.trim().toLowerCase(),
      businessName: body.businessName.trim(),
      service: body.service.trim(),
      message: body.message.trim(),
      receivedAt: new Date().toISOString(),
    };

    // Replace this with Nodemailer, a CRM webhook, or database persistence when ready.
    console.info("New consultation request", submission);

    return NextResponse.json({ ok: true });
  } catch {
    return NextResponse.json({ error: "Unable to process this request right now." }, { status: 400 });
  }
}
