import { eq } from "drizzle-orm";
import { db } from "./db";
import { usersTable } from "./db/schema/users";
import { up } from "drizzle-kit/cli";

//* Database connection text
// const main = async () => {
//   try {
//     const result = await db.execute<{ now: Date }>("select now()");
//     console.log("Database connected successfully!");
//     console.log(result.rows);
//   } catch (error) {
//     console.log("Database connection failed:", error);
//     process.exitCode = 1;
//   } finally {
//     await db.$client.end();
//   }
// };

//* Insert data to database
// const main = async () => {
//   const [created] = await db
//     .insert(usersTable)
//     .values({ name: "John2", age: 32, email: "john2@gmail.com" })
//     .returning();
//   console.log("created", created);

//   await db.$client.end();
// };

//* Get data from database
// const main = async () => {
//   // const result = await db.select().from(usersTable);

//   const [john] = await db
//     .select()
//     .from(usersTable)
//     .where(eq(usersTable.email, "john@gmail.com"));
//   console.log("John", john);

//   if (!john) {
//     console.log("Not Found");
//   } else {
//     console.log(john.name);
//   }
//   await db.$client.end();
// };

//* Update user
// const main = async () => {
//   const [updated] = await db
//     .update(usersTable)
//     .set({ age: 31 })
//     .where(eq(usersTable.email, "john2@gmail.com"))
//     .returning();
//   console.log(updated);
// await db.$client.end();
// };

//* Delete user
// const main = async () => {
//   await db.delete(usersTable).where(eq(usersTable.email, "john2@gmail.com"));
//   await db.$client.end();
// };

// main();
