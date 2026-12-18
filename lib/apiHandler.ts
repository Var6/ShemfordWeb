import { NextResponse } from "next/server";

/**
 * Wraps a route handler so a thrown error becomes a JSON response instead of
 * an unexplained 500 with an HTML body (which the admin pages can't read).
 */
export function apiHandler<A extends unknown[]>(fn: (...args: A) => Promise<Response>) {
  return async (...args: A): Promise<Response> => {
    try {
      return await fn(...args);
    } catch (error: any) {
      if (error?.name === "CastError") {
        return NextResponse.json({ error: "Invalid id or value" }, { status: 400 });
      }
      if (error?.name === "ValidationError") {
        return NextResponse.json({ error: error.message }, { status: 400 });
      }
      if (error instanceof SyntaxError) {
        return NextResponse.json({ error: "Invalid request body" }, { status: 400 });
      }
      console.error("API error:", error);
      return NextResponse.json({ error: error?.message || "Something went wrong" }, { status: 500 });
    }
  };
}

/** Reads the dynamic `[id]` segment from a route context (params is a Promise in Next 16). */
export async function idFrom(context: any): Promise<string> {
  const { id } = await context.params;
  return id as string;
}

export const notFound = (what: string) =>
  NextResponse.json({ error: `${what} not found` }, { status: 404 });
