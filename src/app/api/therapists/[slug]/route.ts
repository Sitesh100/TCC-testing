/* eslint-disable @typescript-eslint/no-unused-vars */
/* eslint-disable @typescript-eslint/no-explicit-any */
import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";

export async function GET(
  req: Request,
  { params }: { params: { slug: string } }
) {
  const { slug } = await params;

  const filePath = path.join(process.cwd(), "public", "data", "therapist.json");

  try {
    const fileContent = fs.readFileSync(filePath, "utf8");
    const data = JSON.parse(fileContent);

    const filtered = data.filter(
      (therapist: any) =>
        therapist?.specialty?.slug && therapist?.specialty?.slug === slug
    );

    return NextResponse.json({
      data: filtered,
      count: filtered.length,
      success: true,
      message: "Therapists filtered by specialty slug",
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Unable to read or filter data" },
      { status: 500 }
    );
  }
}
