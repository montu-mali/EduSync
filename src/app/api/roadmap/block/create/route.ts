import { NextResponse } from "next/server";
import { db } from "../../../../../../db/connect";
import { Prisma } from "@prisma/client";
import { generateId } from "@poiler/utils";

export async function GET() {
  const data = await db.roadmap.findMany();
  return NextResponse.json({ success: true, data });
}

export async function POST(req: Request) {
  try {
    const data: Prisma.RoadmapBlockCreateInput = await req.json();
    const createdRoadmap = await db.roadmapBlock.create({
      data,
    });

    return NextResponse.json({ success: true, data: createdRoadmap });
  } catch (error) {
    return NextResponse.json({ success: false, data: null }, { status: 400 });
  }
}
