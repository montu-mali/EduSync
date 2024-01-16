import { NextResponse } from "next/server";
import { db } from "../../../../db/connect";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);

    const slug = url.searchParams.get("slug");
    const category = url.searchParams.get("category");

    let data;

    // await db.roadmap.deleteMany();
    // await db.roadmapBlock.deleteMany();

    if (slug) {
      data = await db.roadmap.findFirst({
        where: { slug: slug, status: "APPROVED" },
        include: { blocks: true },
      });
    } else if (category) {
      data = await db.roadmap.findMany({
        where: { category: category, status: "APPROVED" },
        include: { blocks: true },
      });
    } else {
      data = await db.roadmap.findMany({
        where: { status: "APPROVED" },
        include: { blocks: true },
      });
    }
    return NextResponse.json({ success: true, data });
  } catch (error) {
    return NextResponse.json({ success: false, data: null });
  }
}
