
import { PutObjectCommand } from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";
import { randomUUID } from "crypto";
import { requireAuth } from "@/lib/requireAuth";
import { s3 } from "@/lib/s3";

const allowedFolders = ["products", "jobs", 'events'];

const allowedTypes = {
  "image/jpeg": "jpg",
  "image/png": "png",
  "image/webp": "webp",
};

export async function POST(request) {
  const access = await requireAuth();

  if (access.error) {
    return access.error;
  }

  try {
    const { fileName, contentType, folder = "products" } =
      await request.json();

    if (!fileName || !contentType) {
      return Response.json(
        { error: "Missing file information" },
        { status: 400 }
      );
    }

    if (!allowedFolders.includes(folder)) {
      return Response.json(
        { error: "Invalid image folder" },
        { status: 400 }
      );
    }

    const extension = allowedTypes[contentType];

    if (!extension) {
      return Response.json(
        { error: "Unsupported image type" },
        { status: 400 }
      );
    }

    const imageKey = `${folder}/${randomUUID()}.${extension}`;

    const command = new PutObjectCommand({
      Bucket: process.env.AWS_S3_BUCKET,
      Key: imageKey,
      ContentType: contentType,
    });

    const uploadUrl = await getSignedUrl(s3, command, {
      expiresIn: 600,
    });

    return Response.json({
      uploadUrl,
      imageKey,
    });
  } catch (error) {
    console.error("Failed to create upload URL:", error);

    return Response.json(
      { error: "Failed to create upload URL" },
      { status: 500 }
    );
  }
}
