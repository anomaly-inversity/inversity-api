import { controller } from "@/base/controller";
import { StorageInput } from "./schema";
import { s3Disk } from "@/util/disk";
import { api } from "@/util/api";
import { doc } from "@/util/doc";

export function storageController() {
  return controller({ prefix: "/storage", tags: ["Storage"] }).post(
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
  );
}
