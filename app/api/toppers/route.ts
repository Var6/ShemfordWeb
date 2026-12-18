import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Topper from "@/models/Topper";
import { apiHandler, idFrom, notFound } from "@/lib/apiHandler";

export const GET = apiHandler(async () => {
  await connectDB();
  const items = await Topper.find().sort({ category: 1, rank: 1, class: 1 }).lean();
  return NextResponse.json(items);
});

export const POST = apiHandler(async (req: Request) => {
  await connectDB();
  const created = await Topper.create(await req.json());
  return NextResponse.json(created, { status: 201 });
});
