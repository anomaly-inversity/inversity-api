import { controller } from "@/base/controller";
import { DocumentService } from "./service";
import { api } from "@/util/api";
import { CreateDocumentInput, DocumentIDParams } from "./schema";
import { doc } from "@/util/doc";

export function documentController() {
  const service = new DocumentService();

  return controller({
    prefix: "/document",
    tags: ["Document"],
    authorized: true,
  })
    .model("DocumentIDParams", DocumentIDParams)
    .model("CreateDocumentInput", CreateDocumentInput)
    .get(
      "/",
      async () => {
        const result = await service.getAll();

        return api.success("Documents fetched", {
          documents: result,
        });
      },
      {
        detail: doc.detail("Get Documents"),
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
      },
    )
    .get(
      "/:id",
      async ({ params }) => {
        const result = await service.getOne({ id: params.id });

        return api.success("Document detail fetched", { document: result });
      },
      {
        params: "DocumentIDParams",
        detail: doc.detail("Get Document Detail"),
      },
    );
}
