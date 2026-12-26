import { eq } from "drizzle-orm";
import { db } from "./db";
import { usersTable } from "./db/schema/userSchema";

const main = async () => {
  const result = await db
    .delete(usersTable)
    .where(eq(usersTable.id, 3))
    .returning();
  console.log(result);
};

main();
