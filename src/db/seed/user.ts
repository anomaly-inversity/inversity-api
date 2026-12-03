import { eq } from "drizzle-orm";
import { db, usersTable } from "..";
import { Seeder } from "./type";
import { passwordHash } from "@/util/password";

export class UserSeeder implements Seeder {
  name = "user-seeder";

  async run() {
    const user: typeof usersTable.$inferInsert = {
      id: "123e4567-e89b-12d3-a456-426614174000",
      email: "user@demo.com",
      name: "Muhammad Izza Alfiansyah",
      password: passwordHash("user"),
    };

    const [isExist] = await db
      .select()
      .from(usersTable)
      .where(eq(usersTable.id, user.id));

    if (isExist) {
      console.log(`User ${user.email} already exist`);
      return;
    }

    await db.insert(usersTable).values(user);
    console.log(`User ${user.email} added`);
  }
}
