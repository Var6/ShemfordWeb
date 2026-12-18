import { NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import Topper from "@/models/Topper";
import { apiHandler, idFrom, notFound } from "@/lib/apiHandler";

export const PUT = apiHandler(async (req: Request, context: any) => {
  await connectDB();
  const updated = await Topper.findByIdAndUpdate(await idFrom(context), { $set: await req.json() }, {
    new: true,
    runValidators: true,
  });
  if (!updated) return notFound("Topper");
  return NextResponse.json(updated);
});

export const DELETE = apiHandler(async (_req: Request, context: any) => {
  await connectDB();
  const deleted = await Topper.findByIdAndDelete(await idFrom(context));
  if (!deleted) return notFound("Topper");
  return NextResponse.json({ message: "Deleted" });
});
