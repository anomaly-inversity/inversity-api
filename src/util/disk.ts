import { config } from "@/core/config";
import { createS3Disk } from "@/core/disk";
import {
  CreateBucketCommand,
  DeleteObjectCommand,
  GetObjectCommand,
  HeadObjectCommand,
  PutObjectCommand,
} from "@aws-sdk/client-s3";
import { getSignedUrl } from "@aws-sdk/s3-request-presigner";

export const s3Disk = {
  client: createS3Disk(),
  bucketName: config.disk.s3.bucketName,
  async createBucket(): Promise<void> {
    await this.client.send(
      new CreateBucketCommand({
        Bucket: this.bucketName,
      }),
    );
  },
  async fileExist(key: string): Promise<boolean> {
    try {
      await this.client.send(
        new HeadObjectCommand({
          Bucket: this.bucketName,
          Key: key,
        }),
      );

      return true;
    } catch (_) {
      return false;
    }
  },
  getCommand(key: string) {
    return new GetObjectCommand({
      Bucket: this.bucketName,
      Key: key,
    });
  },
  putCommand(key: string, { contentType }: { contentType?: string } = {}) {
    return new PutObjectCommand({
      Bucket: this.bucketName,
      Key: key,
      ContentType: contentType,
    });
  },
  deleteCommand(key: string) {
    return new DeleteObjectCommand({
      Bucket: this.bucketName,
      Key: key,
    });
  },
  async getPresignedUrl(command: any) {
    return await getSignedUrl(this.client, command, {
      expiresIn: 60 * 60 * 24,
    });
  },
};
