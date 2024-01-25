import { NextResponse } from "next/server";
import { db } from "../../../../db/connect";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const contact = await db.contact.create({ data });
    return NextResponse.json({ success: true, data: contact });
  } catch (err) {
    return NextResponse.json({ success: false, data: null });
  }
}

export async function GET(req: Request) {
  try {
    const Data = await db.contact.findMany({});
    return NextResponse.json({ success: true, data: Data });
  } catch (err) {
    return NextResponse.json({ success: false, data: null });
  }
}
