import { NextResponse } from "next/server";
import { imagekit } from "../../../../../libs/imagekit";

export async function POST(req: Request) {
  const ImageBuffur = await req.arrayBuffer();

  await imagekit.upload({
    useUniqueFileName: true,
    file: Buffer.from(ImageBuffur),
    fileName: "test",
    folder: "nah",
  });

  return NextResponse.json({ success: true });
}
