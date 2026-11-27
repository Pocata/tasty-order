import { NextRequest, NextResponse } from "next/server";

export async function GET() {
  try {
    await dbConnect();
    const fullMenu = await Single.find({});
    return NextResponse.json(fullMenu, { status: 200 });
  } catch (error) {
    return NextResponse.json(error, { status: 500 });
  }
}
