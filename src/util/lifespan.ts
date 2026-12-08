import { config as loadEnv } from "dotenv";
import { s3Disk } from "./disk";

export function lifespan() {
  try {
    const envRes = loadEnv();
    if (envRes.error) {
      throw "error";
    }

    console.log(".env file loaded");
  } catch (_) {
    console.log("failed to load .env file");
  }

  try {
    s3Disk.createBucket();
    console.log("bucket created");
  } catch (_) {
    console.log("bucket already exist");
  }
}
