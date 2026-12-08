import { S3Client } from "@aws-sdk/client-s3";
import { config } from "./config";

export function createS3Disk() {
  return new S3Client({
    endpoint: config.disk.s3.endpoint,
    region: config.disk.s3.region,
    credentials: {
      accessKeyId: config.disk.s3.accessId,
      secretAccessKey: config.disk.s3.secretKey,
    },
    forcePathStyle: true,
  });
}
