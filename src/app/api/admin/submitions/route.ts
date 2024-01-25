import { NextResponse } from "next/server";
import { db } from "../../../../../db/connect";

export async function GET(req: Request) {
  try {
    let pending;
    pending = await db.roadmap.findMany({
      where: { status: "PENDING" },
      include: { blocks: true },
    });
    let reject = await db.roadmap.findMany({
      where: { status: "REJECTED" },
      include: { blocks: true },
    });
    let approve = await db.roadmap.findMany({
      where: { status: "APPROVED" },
      include: { blocks: true },
    });

    return NextResponse.json({ success: true, pending, reject, approve });
  } catch (error) {
    return NextResponse.json({ success: false, data: null }, { status: 400 });
  }
}
