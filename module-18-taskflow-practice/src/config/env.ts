import "dotenv/config";

const DATABASE_URL = process.env.DATABASE_URL;
if (!DATABASE_URL) {
  throw Error("DATABASE_URL is not found in .env");
}

export const env = {
  PORT: Number(process.env.PORT ?? 9000),
  DATABASE_URL,
};
