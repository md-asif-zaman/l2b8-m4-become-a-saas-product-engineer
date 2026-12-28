import { z } from "zod";

const nameSchema = z.string().trim().min(1).max(255);

const good = nameSchema.safeParse("Rahim");
const bad = nameSchema.safeParse(" ");
console.log({ good, bad: bad.error?.issues });
