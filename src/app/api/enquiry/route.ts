import { NextResponse } from "next/server";
import { PROJECT_SLUG } from "@/lib/chiti";

export async function POST(request: Request) {
  const body = await request.json();
  const consoleUrl = process.env.CHITI_CONSOLE_URL || process.env.NEXT_PUBLIC_CHITI_CONSOLE_URL;

  if (consoleUrl) {
    try {
      const response = await fetch(`${consoleUrl.replace(/\/$/, "")}/api/contact`, {
        method: "POST",
        headers: { "content-type": "application/json" },
        body: JSON.stringify({ ...body, projectSlug: PROJECT_SLUG }),
      });
      const data = await response.json().catch(() => ({}));
      return NextResponse.json(data, { status: response.status });
    } catch {
      // Fall through to local acknowledgement.
    }
  }

  return NextResponse.json(
    {
      mode: "mock",
      data: {
        id: `LEAD-${Date.now().toString().slice(-6)}`,
        name: body.name,
        email: body.email,
        phone: body.phone,
        message: body.message,
        status: "NEW",
      },
    },
    { status: 201 },
  );
}
