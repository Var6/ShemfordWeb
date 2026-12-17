import { NextResponse } from "next/server";
import cloudinary from "@/lib/cloudinary";

export async function POST(req: Request) {
  try {
    const data = await req.formData();
    const files = data.getAll("files") as File[];

    if (!files.length) {
      return NextResponse.json({ error: "No files provided" }, { status: 400 });
    }

    const uploads = await Promise.all(
      files.map(async (file) => {
        const buffer = Buffer.from(await file.arrayBuffer());
        return new Promise<{ url?: string; name: string }>((resolve, reject) => {
          cloudinary.uploader
            .upload_stream({ folder: "uploads", resource_type: "auto" }, (error, result) => {
              if (error) reject(error);
              else resolve({ url: result?.secure_url, name: file.name });
            })
            .end(buffer);
        });
      })
    );

    return NextResponse.json(uploads.length === 1 ? uploads[0] : uploads);
  } catch (error: any) {
    return NextResponse.json(
      { error: error?.message || "Upload failed" },
      { status: 500 }
    );
  }
}
