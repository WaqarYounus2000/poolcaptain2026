
import { ListObjectsV2Command } from "@aws-sdk/client-s3";
import { s3 } from "../../../lib/s3";

const BUCKET = process.env.AWS_BUCKET_NAME;
const REGION = process.env.AWS_REGION;

const isVideo = (key) => {
  return /\.(mp4|mov|webm|ogg|m4v)$/i.test(key);
};

const getS3Url = (key) => {
  return `https://${BUCKET}.s3.${REGION}.amazonaws.com/${key
    .split("/")
    .map(encodeURIComponent)
    .join("/")}`;
};

export async function GET() {
  try {
    const objects = [];
    let continuationToken;

    // FETCH ALL OBJECTS, INCLUDING PAGINATED RESULTS
    do {
      const response = await s3.send(
        new ListObjectsV2Command({
          Bucket: BUCKET,
          ContinuationToken: continuationToken,
        })
      );

      objects.push(...(response.Contents || []));
      continuationToken = response.IsTruncated
        ? response.NextContinuationToken
        : undefined;

    } while (continuationToken);

    // CREATE A SET OF EXISTING S3 KEYS
    const existingKeys = new Set(
      objects.map((item) => item.Key).filter(Boolean)
    );

    // EXCLUDE THUMBNAILS FROM NORMAL GALLERY
    const galleryItems = objects
      .filter((item) => {
        return (
          item.Key &&
          !item.Key.startsWith("thumbnails/") &&
          !item.Key.endsWith("/")
        );
      })
      .sort((a, b) => {
        return new Date(b.LastModified) - new Date(a.LastModified);
      })
      .map((item) => {
        const video = isVideo(item.Key);

        const thumbnailKey = video
          ? `thumbnails/${item.Key}.webp`
          : null;

        const thumbnail = thumbnailKey &&
          existingKeys.has(thumbnailKey)
            ? getS3Url(thumbnailKey)
            : null;

        return {
          key: item.Key,
          image: getS3Url(item.Key),
          thumbnail,
          uploadedAt: item.LastModified,
          size: item.Size,
        };
      });

    return Response.json({
      data: galleryItems,
      count: galleryItems.length,
    });

  } catch (err) {
    console.error("S3 ERROR:", err);

    return Response.json(
      { error: err.message, data: [] },
      { status: 500 }
    );
  }
}
