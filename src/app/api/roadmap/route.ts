import { NextResponse } from "next/server";
import { db } from "../../../../db/connect";

export async function GET() {
  try {
    // await db.roadmap.deleteMany();
    const data = await db.roadmap.findMany({ include: { blocks: true } });
    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json({ success: false, data: null });
  }
}
