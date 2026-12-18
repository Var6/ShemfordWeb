import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Event from "@/models/Events";
import { apiHandler, idFrom, notFound } from "@/lib/apiHandler";

export const GET = apiHandler(async () => {
  await connectDB();
  const items = await Event.find().sort({ createdAt: -1 });
  return NextResponse.json(items);
});

export const POST = apiHandler(async (req: Request) => {
  await connectDB();
  const created = await Event.create(await req.json());
  return NextResponse.json(created);
});
