import sharp from "sharp";
import { HttpError } from "./security";
export const maxUploadBytes = 5 * 1024 * 1024;
export async function validateImage(bytes: Buffer, mime: string) {
  if (
    !["image/jpeg", "image/png", "image/webp"].includes(mime) ||
    !bytes.length ||
    bytes.length > maxUploadBytes
  )
    throw new HttpError(422, "Upload a JPEG, PNG or WebP image up to 5 MB.");
  try {
    const image = sharp(bytes, { limitInputPixels: 16000000, animated: false });
    const meta = await image.metadata();
    const expected = {
      "image/jpeg": "jpeg",
      "image/png": "png",
      "image/webp": "webp",
    }[mime];
    if (
      meta.format !== expected ||
      (meta.pages ?? 1) > 1 ||
      !meta.width ||
      !meta.height
    )
      throw new Error("Invalid image");
    // Decode and re-encode; drop metadata and active/non-image payloads, bound dimensions.
    return await image
      .rotate()
      .resize({
        width: 2048,
        height: 2048,
        fit: "inside",
        withoutEnlargement: true,
      })
      .webp({ quality: 85 })
      .toBuffer();
  } catch {
    throw new HttpError(
      422,
      "This image could not be read. Use a valid image under 16 megapixels.",
    );
  }
}
