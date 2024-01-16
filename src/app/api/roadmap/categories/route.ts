import { NextResponse } from "next/server";
import { db } from "../../../../../db/connect";
import { combineAndCalculateCategories } from "@/utils/combineAndCalculateCategories";

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);

    const slug = url.searchParams.get("slug");

    const category = url.searchParams.get("category");

    let data;

    data = await db.roadmap.findMany({
      where: { status: "APPROVED" },
      select: {
        category: true,
      },
    });

    data = combineAndCalculateCategories(data);

    return NextResponse.json({ success: true, data });
  } catch (error) {
    console.log(error);

    return NextResponse.json({ success: false, data: null }, { status: 400 });
  }
}
