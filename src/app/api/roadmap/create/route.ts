import { NextResponse } from "next/server";
import { db } from "../../../../../db/connect";
import { Prisma } from "@prisma/client";
import { generateId } from "@poiler/utils";

export async function GET() {
  const data = await db.roadmap.findMany();
  return NextResponse.json({ success: true, data });
}

export async function POST(req: Request) {
  try {
    const data: Prisma.RoadmapCreateInput = await req.json();
    const blocks = data.blocks as Prisma.RoadmapBlockCreateInput[];
    const slug = data.name
      .toLocaleLowerCase()
      .replaceAll("_", "-")
      .replaceAll(" ", "-")
      .slice(0, 30);
    let createdRoadmap;

    if (blocks && blocks.length > 0) {
      createdRoadmap = await db.roadmap.create({
        data: { ...data, slug, blocks: { createMany: { data: blocks } } },
      });
    } else {
      createdRoadmap = await db.roadmap.create({
        data: { ...data, slug },
      });
    }

    return NextResponse.json({ success: true, data: createdRoadmap });
  } catch (error) {
    return NextResponse.json({ success: false, data: null }, { status: 400 });
  }
}
