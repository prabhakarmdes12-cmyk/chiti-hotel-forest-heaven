import { NextResponse } from "next/server";
import { PROJECT_SLUG } from "@/lib/chiti";

export async function POST(request: Request) {
  const body = await request.json();

  console.info("hotel analytics event", {
    project: PROJECT_SLUG,
    event: body.event,
    properties: body.properties || {},
  });

  return NextResponse.json({ ok: true, mode: "local" });
}
