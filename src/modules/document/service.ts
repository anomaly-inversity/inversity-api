import { db, documentsTable } from "@/db";
import { s3Disk } from "@/util/disk";
import { rabbitMQ } from "@/util/mq";
import { eq } from "drizzle-orm";
import moment from "moment";

interface GetDocuments {
  userId?: any;
  orderBy?: "name-asc" | "name-desc" | "uploadedAt-asc" | "uploadedAt-desc";
  dateRange?: string;
}

interface GetOneDocument {
  id: string;
}

interface CreateDocument {
  title: string;
  filePath: string;
  userId: string;
}

interface UpdateDocument {
  id: string;
  title?: string;
}

export class DocumentService {
  async getAll({ userId, orderBy, dateRange }: GetDocuments = {}) {
    const dateRanges = dateRange?.split(":");
    const result = await db.query.documentsTable.findMany({
      where: {
        userId,
        createdAt: dateRanges
          ? {
              AND: [
                {
                  gte: moment(dateRanges[0]).toDate(),
                  lte: moment(dateRanges[1]).toDate(),
                },
              ],
            }
          : {},
      },
      orderBy: orderBy
        ? {
            title: !orderBy?.includes("name")
              ? undefined
              : orderBy?.includes("asc")
                ? "asc"
                : "desc",
            createdAt: !orderBy?.includes("createdAt")
              ? undefined
              : orderBy?.includes("asc")
                ? "asc"
                : "desc",
          }
        : {},
    });

    return result;
  }

  async getOne({ id }: GetOneDocument) {
    const result = await db.query.documentsTable.findFirst({
      where: { id },
      with: {
        user: true,
        reviews: true,
      },
    });

    if (!result) {
      throw new Error("Document not found");
    }

    return result;
  }

  async create(data: CreateDocument) {
    const isFileExist = await s3Disk.fileExist(data.filePath);

    if (!isFileExist) {
      throw new Error("File is not exists");
    }

    const [result] = await db
      .insert(documentsTable)
      .values({
        userId: data.userId,
        title: data.title,
        filePath: data.filePath,
      })
      .returning();

    await this.sendToJob(result.id);

    return result;
  }

  async update(data: UpdateDocument) {
    const document = await db.query.documentsTable.findFirst({
      where: { id: data.id },
    });

    if (!document) {
      throw new Error("Document not found");
    }

    if (data.title) {
      document.title = data.title;
    }

    const [updatedDocument] = await db
      .update(documentsTable)
      .set(document)
      .where(eq(documentsTable.id, document.id))
      .returning();

    return updatedDocument;
  }

  async rebuild({ id }: GetOneDocument) {
    const document = await db.query.documentsTable.findFirst({
      where: { id },
    });

    if (!document) {
      throw new Error("Document not found");
    }

    await this.sendToJob(document.id);

    return document;
  }

  async sendToJob(documentId: string) {
    await rabbitMQ.publish(
      "document.topic",
      "document.store",
      Buffer.from(
        JSON.stringify({
          documentId,
        }),
      ),
    );
  }
}
