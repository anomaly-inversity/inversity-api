import { db, documentsTable } from "@/db";
import { s3Disk } from "@/util/disk";
import { rabbitMQ } from "@/util/mq";

interface GetDocuments {
  userId?: any;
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
  async getAll({ userId }: GetDocuments = {}) {
    const result = await db.query.documentsTable.findMany({
      where: {
        userId,
      },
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
