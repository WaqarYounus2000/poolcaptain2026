import { ListObjectsV2Command } from "@aws-sdk/client-s3";
import { s3 } from "../../../lib/s3";

export async function GET() {
  try {
    const data = await s3.send(
      new ListObjectsV2Command({
        Bucket: process.env.AWS_BUCKET_NAME,
      })
    );

    const images = (data.Contents || [])
      .filter((item) => item.Key)
      .sort((a, b) => {
        return new Date(b.LastModified) - new Date(a.LastModified);
      })
      .map((item) => ({
        key: item.Key,
        image: `https://${process.env.AWS_BUCKET_NAME}.s3.ap-southeast-2.amazonaws.com/${item.Key}`,
        uploadedAt: item.LastModified,
        size: item.Size,
      }));

    return Response.json({
      data: images,
      count: images.length,
    });

  } catch (err) {
    console.error("S3 ERROR:", err);

    return Response.json(
      { error: err.message, data: [] },
      { status: 500 }
    );
  }
}