import { NextResponse } from "next/server";
import { db } from "../../../../../db/connect";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const quetionData = await db.forumQuetions.create({ data });
    return NextResponse.json({ success: true, data: quetionData });
  } catch (err) {
    return NextResponse.json({ success: false, data: null });
  }
}

export async function GET(req: Request) {
  const url = new URL(req.url);
  const id = url.searchParams.get("id");
  try {
    const Data = await db.forumQuetions.findMany({ where: { subjectId: id } });
    return NextResponse.json({ success: true, data: Data });
  } catch (err) {
    return NextResponse.json({ success: false, data: null, err });
  }
}
