import { NextResponse } from "next/server";
import { db } from "../../../../../db/connect";
// import { db } from "../../../../db/connect";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const answerData = await db.answerData.create({ data });
    return NextResponse.json({ success: true, data: answerData });
  } catch (err) {
    return NextResponse.json({ success: false, data: null });
  }
}

export async function GET(req: Request) {
  try {
    const Data = await db.answerData.findMany({});
    return NextResponse.json({ success: true, data: Data });
  } catch (err) {
    return NextResponse.json({ success: false, data: null });
  }
}
