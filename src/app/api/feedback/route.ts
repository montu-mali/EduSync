import { NextResponse } from "next/server";
import { db } from "../../../../db/connect";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const feedBack = await db.feedBack.create({ data });
    return NextResponse.json({ success: true, data: feedBack });
  } catch (error) {
    return NextResponse.json({ success: false, data: null });
  }
}
export async function GET(req: Request) {
  try {
    const feedbackData = await db.feedBack.findMany({
      where: { rating: { gt: 2 } },
    });
    return NextResponse.json({ success: true, data: feedbackData });
  } catch (error) {
    return NextResponse.json(
      { success: false, data: null },
      { status: 400 }
    ) as any;
  }
}
