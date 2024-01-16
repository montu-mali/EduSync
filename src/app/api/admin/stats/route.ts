import { NextResponse } from "next/server";
import { db } from "../../../../../db/connect";
import { Prisma } from "@prisma/client";
import { clerk } from "../../../../../libs/clerkClient";

export async function GET(req: Request) {
  try {
    const transaction = await db.$transaction([
      db.roadmap.count(),
      db.roadmap.count({ where: { status: "APPROVED" } }),
      db.roadmap.count({ where: { status: "REJECTED" } }),
      db.roadmap.count({ where: { status: "PENDING" } }),
      db.roadmapBlock.count(),
    ]);
    const totalRoadmaps = transaction[0];
    const totalApprovedRoadmaps = transaction[1];
    const totalRejectedRoadmaps = transaction[2];
    const totalPendingRoadmaps = transaction[3];
    const totalRoadmapBlocks = transaction[4];

    const count = await clerk.users.getCount();

    return NextResponse.json({
      success: true,
      data: {
        userCount: count,
        totalRoadmaps,
        totalApprovedRoadmaps,
        totalRejectedRoadmaps,
        totalPendingRoadmaps,
        totalRoadmapBlocks,
      },
    });
  } catch (error) {
    console.error(error);
    return NextResponse.json({ success: false, data: null }, { status: 400 });
  }
}
