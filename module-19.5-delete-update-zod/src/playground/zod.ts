import { createUserSchema } from "../db/modules/user/user.validation";

const result = createUserSchema.safeParse({
  name: "    ",
  age: -23,
  email: "RAHIM",
  role: "admin",
});

console.log(result.error?.issues);
