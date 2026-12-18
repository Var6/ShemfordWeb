import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Announcement from "@/models/Announcement";
import { apiHandler, idFrom, notFound } from "@/lib/apiHandler";

export const PUT = apiHandler(async (req: Request, context: any) => {
  await connectDB();
  const updated = await Announcement.findByIdAndUpdate(await idFrom(context), { $set: await req.json() }, {
    new: true,
    runValidators: true,
  });
  if (!updated) return notFound("Announcement");
  return NextResponse.json(updated);
});

export const DELETE = apiHandler(async (_req: Request, context: any) => {
  await connectDB();
  const deleted = await Announcement.findByIdAndDelete(await idFrom(context));
  if (!deleted) return notFound("Announcement");
  return NextResponse.json({ success: true });
});
