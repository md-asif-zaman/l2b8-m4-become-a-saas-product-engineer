import { db } from "./db";
import { usersTable } from "./db/schema/users";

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

const main = async () => {
  const result = await db
    .insert(usersTable)
    .values({ name: "John", age: 30, email: "john@gmail.com" });
  console.log(result);
  await db.$client.end();
};

main();
