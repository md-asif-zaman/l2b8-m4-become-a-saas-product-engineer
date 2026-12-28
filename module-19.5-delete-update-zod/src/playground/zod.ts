import { z } from "zod";
import { createUserSchema } from "../db/modules/user/user.validation";

const result = createUserSchema.safeParse({
  name: "    ",
  age: -23,
  email: "RAHIM",
  role: "admin",
});

if (!result.success) {
  console.log("Message: ", result.error.issues[0]?.message);
  console.log(z.flattenError(result?.error));
}
