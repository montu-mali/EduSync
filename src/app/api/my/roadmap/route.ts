import { NextResponse } from "next/server";
import { db } from "../../../../../db/connect";
import { getAuth } from "@clerk/nextjs/server";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);

    const { userId } = getAuth(req as any);

    let data;

    if (userId) {
      data = await db.roadmap.findMany({
        where: { userId: userId },
        include: { blocks: true },
      });
    } else {
      return NextResponse.json({ success: false, data: null }, { status: 400 });
    }
    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json({ success: false, data: null }, { status: 400 });
  }
}
