import { NextResponse } from "next/server";
import { db } from "../../../../../db/connect";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    yarn;
    const quetionData = await db.forumSubject.create({ data });
    return NextResponse.json({ success: true, data: quetionData });
  } catch (err) {
    return NextResponse.json({ success: false, data: null });
  }
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const id = url.searchParams.get("id");
    let data;
    // data = await db.forumSubject.findFirst({ where: { id: id } });

    return NextResponse.json({ success: true, data: id });
  } catch (err) {
    return NextResponse.json({ success: false, data: null, err });
  }
}
