import { ZodError } from "zod";
import { HttpError } from "./security";
export function failure(error: unknown) {
  if (error instanceof ZodError)
    return Response.json(
      {
        message: "Please review the field errors below.",
        errors: error.issues.map((i) => ({
          field: i.path.join("."),
          message: i.message,
        })),
      },
      { status: 422, headers: { "Cache-Control": "no-store" } },
    );
  const known = error instanceof HttpError;
  return Response.json(
    {
      message: known
        ? error.message
        : "The request could not be completed. Please try again.",
    },
    {
      status: known ? error.status : 503,
      headers: {
        "Cache-Control": "no-store",
        ...(known && error.status === 429 ? { "Retry-After": "60" } : {}),
      },
    },
  );
}
export function result(value: unknown, status = 200) {
  return Response.json(value, {
    status,
    headers: { "Cache-Control": "private, no-store" },
  });
}
