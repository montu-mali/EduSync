import { NextResponse } from "next/server";
import { db } from "../../../../../db/connect";
import { Prisma } from "@prisma/client";


export async function PUT(req: Request) {

    try {
        const data = await req.json()

        if (!data || !data.id) {
            return NextResponse.json({ success: false, data: null });
        }

        const updatedData = await db.roadmap.update({
            where: { id: data.id },
            data: {
                category: data.category||null,
                status: "APPROVED"
            },
        });
        return NextResponse.json({ success: true, data: updatedData });
    } catch (error) {
        console.error(error);
        return NextResponse.json({ success: false, data: null });
    }
}