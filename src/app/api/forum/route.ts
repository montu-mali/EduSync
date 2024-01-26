import { NextResponse } from "next/server";
import { db } from "../../../../db/connect";
import { error } from "console";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const forumData = await db.forumSubject.create({ data });
    return NextResponse.json({ success: true, data: forumData });
  } catch (err) {
    return NextResponse.json({ success: false, data: null });
  }
}

export async function GET(req: Request) {
  try {
    const Data = await db.forumSubject.findMany({});
    return NextResponse.json({ success: true, data: Data });
  } catch (err) {
    return NextResponse.json({ success: false, data: null, err });
  }
}
