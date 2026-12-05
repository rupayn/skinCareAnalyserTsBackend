import { statusCode500 } from "@/config";
import { ApiError, logger } from "@/lib";
import { mkdirSync, existsSync, writeFileSync } from "node:fs";
import path from "node:path";
import { randomUUID } from "node:crypto";
import { ErrorCodeEnums } from "@/features";

export const saveFileToFolder = async function saveFileToFolder({
  folderPath,
  file,
}: {
  folderPath: string;
  file: File;
}): Promise<void> {
  try {
    // Create folder if it doesn't exist
    if (!existsSync(folderPath)) {
      mkdirSync(folderPath, { recursive: true });
    }

    // Extract original file extension
    const extension = path.extname(path.basename(file.name));

    // Generate unique filename
    const filename = `${file.name.replace(".json", "")}-${randomUUID()}${extension}`;

    // Generate full file path
    const fullPath = path.join(folderPath, filename);

    // Convert file to buffer
    const buffer = Buffer.from(await file.arrayBuffer());

    // Save file
    writeFileSync(fullPath, buffer);
  } catch (error) {
    logger.error(error);
    throw new ApiError({
      statusCode: statusCode500,
      code: ErrorCodeEnums.INVALID_CREDENTIAL,
      message: "Failed to save file",
    });
  }
};
