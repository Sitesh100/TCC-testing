/* eslint-disable @typescript-eslint/no-unused-vars */
import { NextResponse } from "next/server";
import path from "path";
import fs from "fs";

export async function GET() {
  const filePath = path.join(process.cwd(), "public", "data", "therapist.json");

  try {
    const fileContent = fs.readFileSync(filePath, "utf8");
    const data = JSON.parse(fileContent);
    return NextResponse.json({
      data: data,
      count: data.length,
      success: true,
      message: "Therapists data retrieved successfully",
    });
  } catch (err) {
    return NextResponse.json(
      { error: "Unable to read therapist data" },
      { status: 500 }
    );
  }
}
