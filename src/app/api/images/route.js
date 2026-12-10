import {
  GetObjectCommand,
  DeleteObjectCommand,
} from "@aws-sdk/client-s3";

import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { requireAuth } from "@/lib/requireAuth";
import { s3 } from "@/lib/s3";

const allowedFolders = ["products", "jobs", "events"];

function isValidImageKey(imageKey) {
  if (typeof imageKey !== "string") {
    return false;
  }

  const match = imageKey.match(
    /^(products|jobs)\/[a-zA-Z0-9_-]+\.(jpg|jpeg|png|webp)$/
  );

  return Boolean(match && allowedFolders.includes(match[1]));
}

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const imageKey = searchParams.get("key");

    if (!imageKey || !isValidImageKey(imageKey)) {
      return Response.json(
        { error: "Invalid image key" },
        { status: 400 }
      );
    }

    const command = new GetObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET,
      Key: imageKey,
    });

    const imageUrl = await getSignedUrl(s3, command, {
      expiresIn: 3600,
    });

    return Response.json({ imageUrl });
  } catch (error) {
    console.error("Failed to get S3 image:", error);

    return Response.json(
      { error: "Failed to get image" },
      { status: 500 }
    );
  }
}

export async function DELETE(request) {
  const access = await requireAuth();

  if (access.error) {
    return access.error;
  }

  try {
    const { searchParams } = new URL(request.url);
    const imageKey = searchParams.get("key");

    if (!imageKey || !isValidImageKey(imageKey)) {
      return Response.json(
        { error: "Invalid image key" },
        { status: 400 }
      );
    }

    const command = new DeleteObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET,
      Key: imageKey,
    });

    await s3.send(command);

    return Response.json({
      message: "Image deleted successfully",
    });
  } catch (error) {
    console.error("Failed to delete S3 image:", error);

    return Response.json(
      { error: "Failed to delete image" },
      { status: 500 }
    );
  }
}