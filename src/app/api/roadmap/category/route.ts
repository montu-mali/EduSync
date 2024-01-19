import { NextResponse } from "next/server";
import { db } from "../../../../../db/connect";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);

    const slug = url.searchParams.get("slug");

    let data;

    data = await db.roadmap.findMany({
      where: { category: slug, status: "APPROVED" },
      include: { blocks: true },
    });

    return NextResponse.json({ success: true, url });
  } catch (error) {
    return NextResponse.json({ success: false, data: null });
  }
}
