import { NextResponse } from "next/server";
import { db } from "../../../../../db/connect";

export async function GET(req: Request) {

    try {
        let data
        data = await db.roadmap.findMany({ where: { isVerified: false } });
        return NextResponse.json({ success: true, data });
    } catch (error) {
        return NextResponse.json({ success: false, data: null });
    }
}