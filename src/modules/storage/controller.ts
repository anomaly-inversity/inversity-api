import { controller } from "@/base/controller";
import { StorageInput } from "./schema";
import { s3Disk } from "@/util/disk";
import { api } from "@/util/api";
import { doc } from "@/util/doc";
import { GetObjectCommand } from "@aws-sdk/client-s3";

export function storageController() {
  return controller({ prefix: "/storage", tags: ["Storage"] })
    .post(
      "/presigned-url",
      async (c) => {
        const { key, action, contentType } = c.body;
        let command: any;

        switch (action) {
          case "get": {
            command = s3Disk.getCommand(key);
            break;
          }
          case "put": {
            command = s3Disk.putCommand(key, {
              contentType: contentType || undefined,
            });
            break;
          }
          case "delete": {
            command = s3Disk.deleteCommand(key);
            break;
          }
        }

        const url = await s3Disk.getPresignedUrl(command);

        return api.success("Presigned url generated", { url });
      },
      {
        detail: doc.detail("Get Presigned Url"),
        body: StorageInput,
      },
    )
    .get(
      "/*",
      async (c) => {
        let path = c.params["*"];
        path = path.startsWith("/") ? path.slice(1) : path;
        path = decodeURIComponent(path);

        try {
          const res = await s3Disk.client.send(
            new GetObjectCommand({
              Bucket: s3Disk.bucketName,
              Key: path,
            }),
          );

          if (!res.Body) {
            c.set.status = 404;
            return api.fail("File not found");
          }

          return new Response(res.Body.transformToWebStream(), {
            headers: {
              "Content-Type": res.ContentType || "application/octet-stream",
              ...(res.ContentLength && {
                "Content-Length": res.ContentLength.toString(),
              }),
              ...(res.ETag && { ETag: res.ETag }),
            },
          });
        } catch (err: any) {
          if (err.name === "NoSuchKey") {
            c.set.status = 404;
            return "File not found";
          }
          c.set.status = 500;
          return "Internal Server Error";
        }
      },
      {
        detail: {
          hide: true,
        },
      },
    );
}
