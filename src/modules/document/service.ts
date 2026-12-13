import { db, documentsTable } from "@/db";
import { s3Disk } from "@/util/disk";
import { rabbitMQ } from "@/util/mq";
import * as moment from "moment";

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
          : undefined,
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
        : undefined,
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

    await rabbitMQ.publish(
      "document.topic",
      "document.store",
      Buffer.from(
        JSON.stringify({
          documentId: result.id,
        }),
      ),
    );

    return result;
  }
}
