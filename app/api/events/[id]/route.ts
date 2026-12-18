import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Event from "@/models/Events";
import { apiHandler, idFrom, notFound } from "@/lib/apiHandler";

export const PUT = apiHandler(async (req: Request, context: any) => {
  await connectDB();
  const updated = await Event.findByIdAndUpdate(await idFrom(context), { $set: await req.json() }, {
    new: true,
    runValidators: true,
  });
  if (!updated) return notFound("Event");
  return NextResponse.json(updated);
});

export const DELETE = apiHandler(async (_req: Request, context: any) => {
  await connectDB();
  const deleted = await Event.findByIdAndDelete(await idFrom(context));
  if (!deleted) return notFound("Event");
  return NextResponse.json({ message: "Event deleted" });
});
