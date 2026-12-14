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
      async ({ user, params }) => {
        const result = await service.getOne({
          id: params.id,
          userId: user!.id,
        });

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
      async ({ user, body, params }) => {
        const result = await service.update({
          title: body.title,
          id: params.id,
          userId: user!.id,
        });

        return api.success("Document updated", { document: result });
      },
      {
        body: "UpdateDocumentInput",
        params: "DocumentIDParams",
        detail: doc.detail("Update Document"),
        auth: true,
      },
    )
    .delete(
      "/:id",
      async ({ params, user }) => {
        const result = await service.delete({ id: params.id, userId: user.id });

        return api.success("Document deleted", { document: result });
      },
      {
        params: "DocumentIDParams",
        detail: doc.detail("Delete Document"),
        auth: true,
      },
    )
    .post(
      "/:id/rebuild",
      async ({ params, user }) => {
        const result = await service.rebuild({
          id: params.id,
          userId: user.id,
        });
        return api.success("Rebuild document in process", { document: result });
      },
      {
        params: "DocumentIDParams",
        detail: doc.detail("Rebuild Document"),
        auth: true,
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
