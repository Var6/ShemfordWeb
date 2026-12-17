import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Faculty from "@/models/Faculty";

export async function GET() {
  await connectDB();
  const faculties = await Faculty.find();
  return NextResponse.json(faculties);
}

export async function POST(req: Request) {
  try {
    await connectDB();
    const { name, subject, achievements, experience, joinedDate, bio, message, profileUrl } = await req.json();

    if (!name?.trim() || !subject?.trim()) {
      return NextResponse.json({ error: "Name and subject are required" }, { status: 400 });
    }

    const faculty = await Faculty.create({
      name,
      subject,
      achievements,
      experience,
      joinedDate,
      bio,
      message,
      profileUrl,
    });

    return NextResponse.json(faculty);
  } catch (error: any) {
    return NextResponse.json({ error: error.message || "Something went wrong" }, { status: 500 });
  }
}
