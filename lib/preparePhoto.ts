import { photoSize, photoType } from "./photo";

/**
 * Cuts the middle square out of a picture and makes it small. The new file has none of the
 * original's hidden details, such as where it was taken. Returns null if the browser cannot open the file.
 */
export async function preparePhoto(file: File): Promise<Blob | null> {
  const url = URL.createObjectURL(file);
  try {
    const image = new Image();
    image.src = url;
    await image.decode();
    const side = Math.min(image.naturalWidth, image.naturalHeight);
    if (side === 0) return null;

    const canvas = document.createElement("canvas");
    canvas.width = photoSize;
    canvas.height = photoSize;
    const context = canvas.getContext("2d");
    if (!context) return null;
    // JPEG has no see-through parts, so put white behind them.
    context.fillStyle = "white";
    context.fillRect(0, 0, photoSize, photoSize);
    context.imageSmoothingQuality = "high";
    context.drawImage(
      image,
      (image.naturalWidth - side) / 2,
      (image.naturalHeight - side) / 2,
      side,
      side,
      0,
      0,
      photoSize,
      photoSize,
    );
    return await new Promise((resolve) => canvas.toBlob(resolve, photoType, 0.85));
  } catch {
    return null;
  } finally {
    URL.revokeObjectURL(url);
  }
}
