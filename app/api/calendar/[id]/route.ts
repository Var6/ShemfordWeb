import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Calendar from "@/models/Calendar";
import { apiHandler, idFrom, notFound } from "@/lib/apiHandler";

export const PUT = apiHandler(async (req: Request, context: any) => {
  await connectDB();
  const updated = await Calendar.findByIdAndUpdate(await idFrom(context), { $set: await req.json() }, {
    new: true,
    runValidators: true,
  });
  if (!updated) return notFound("Calendar");
  return NextResponse.json(updated);
});

export const DELETE = apiHandler(async (_req: Request, context: any) => {
  await connectDB();
  const deleted = await Calendar.findByIdAndDelete(await idFrom(context));
  if (!deleted) return notFound("Calendar");
  return NextResponse.json({ message: "Deleted successfully" });
});
