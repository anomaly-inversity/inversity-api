import { Seeder } from "./type";
import { UserSeeder } from "./user";

const seeders: Seeder[] = [new UserSeeder()];

async function main() {
  for await (const seeder of seeders) {
    console.log(`Running seeder ${seeder.name}`);
    await seeder.run();
    console.log(`Seeder ${seeder.name} migrated`);

    console.log("");
  }

  process.exit(0);
}

main();
