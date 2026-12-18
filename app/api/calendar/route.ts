import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Calendar from "@/models/Calendar";
import { apiHandler } from "@/lib/apiHandler";

export const GET = apiHandler(async () => {
  await connectDB();
  return NextResponse.json(await Calendar.find().sort({ createdAt: -1 }));
});

export const POST = apiHandler(async (req: Request) => {
  await connectDB();
  return NextResponse.json(await Calendar.create(await req.json()));
});

// Kept for older callers that send the id in the body; prefer DELETE /api/calendar/[id].
export const DELETE = apiHandler(async (req: Request) => {
  await connectDB();
  const { id } = await req.json();
  await Calendar.findByIdAndDelete(id);
  return NextResponse.json({ message: "Deleted successfully" });
});
