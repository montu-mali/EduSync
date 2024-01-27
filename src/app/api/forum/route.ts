import { NextResponse } from "next/server";
import { db } from "../../../../db/connect";
import { error } from "console";

export async function POST(req: Request) {
  try {
    const data = await req.json();
    const forumData = await db.forumSubject.create({ data });
    return NextResponse.json({ success: true, data: forumData });
  } catch (err) {
    return NextResponse.json({ success: false, data: null });
  }
}

export async function GET(req: Request) {
  try {
    const url = new URL(req.url);
    const id = url.searchParams.get("id");
    const x = url.searchParams.get("x");
    const qi = url.searchParams.get("qi");
    const oneQ = url.searchParams.get("oneq");
    let data;
    if (id) {
      data = await db.forumSubject.findFirst({ where: { id: id } });
    } else if (x) {
      data = await db.forumQuetions.findMany({
        where: { subjectId: x },
      });
    } else if (oneQ) {
      data = await db.forumQuetions.findFirst({
        where: { id: oneQ },
      });
    } else if (qi) {
      data = await db.answerData.findMany({
        where: { questionId: qi },
      });
    } else {
      data = await db.forumSubject.findMany({});
    }
    return NextResponse.json({ success: true, data: data });
  } catch (err) {
    return NextResponse.json({ success: false, data: null, err });
  }
}
