import { controller } from "@/base/controller";
import { DocumentService } from "./service";
import { api } from "@/util/api";
import {
  CreateDocumentInput,
  DocumentIDParams,
  DocumentsParams,
  UpdateDocumentInput,
} from "./schema";
import { doc } from "@/util/doc";
import { authMiddleware } from "@/middleware/auth";
import { redisSubscriber } from "@/util/redis";

export function documentController() {
  const service = new DocumentService();

  return controller({
    prefix: "/document",
    tags: ["Document"],
    authorized: true,
  })
    .use(authMiddleware())
    .model("DocumentIDParams", DocumentIDParams)
    .model("CreateDocumentInput", CreateDocumentInput)
    .model("UpdateDocumentInput", UpdateDocumentInput)
    .model("DocumentsParams", DocumentsParams)
    .get(
      "/",
      async ({ user, query }) => {
        const result = await service.getAll({
          userId: user?.id,
          orderBy: query.orderBy || undefined,
          dateRange: query.dateRange || undefined,
        });

        return api.success("Documents fetched", {
          documents: result,
        });
      },
      {
        query: "DocumentsParams",
        detail: doc.detail("Get Documents"),
        auth: true,
      },
    )
    .post(
      "/",
      async ({ user, body, set }) => {
        try {
          const result = await service.create({
            userId: user?.id as any,
            title: body.title,
            filePath: body.filePath,
          });

          return api.success("Document created", {
            document: result,
          });
        } catch (err: any) {
          set.status = 400;
          return api.fail(err?.message);
        }
      },
      {
        detail: doc.detail("Create Document"),
        body: "CreateDocumentInput",
        auth: true,
      },
    )
    .get(
      "/:id",
      async ({ user, params, set }) => {
        const result = await service.getOne({ id: params.id });

        if (result?.userId != user?.id) {
          set.status = 403;
          return api.fail("Access forbidden");
        }

        return api.success("Document detail fetched", { document: result });
      },
      {
        params: "DocumentIDParams",
        detail: doc.detail("Get Document Detail"),
        auth: true,
      },
    )
    .patch(
      "/:id",
      async ({ body, params }) => {
        const result = await service.update({
          title: body.title,
          id: params.id,
        });

        return api.success("Document updated", { document: result });
      },
      {
        body: "UpdateDocumentInput",
        params: "DocumentIDParams",
        detail: doc.detail("Update Document"),
      },
    )
    .post(
      "/:id/rebuild",
      async ({ params }) => {
        const result = await service.rebuild({ id: params.id });
        return api.success("Rebuild document in process", { document: result });
      },
      {
        params: "DocumentIDParams",
        detail: doc.detail("Rebuild Document"),
      },
    )
    .ws("/:id/job", {
      detail: doc.detail("Subscribe"),
      params: "DocumentIDParams",
      message: (ws) => {
        const { params } = ws.data;
        redisSubscriber.subscribe(`document:${params.id}`, (message) => {
          const data = JSON.parse(message);
          ws.send(data);
        });
      },
    });
}
