import { DataSource } from "typeorm";

export = new DataSource({
  type: "postgres",
  host: "localhost",
  port: 5432,
  username: "postgres",
  database: String(process.env.DB_NAME as string),
  password: String(process.env.DB_PASSWORD as string),
  entities: ["dist/**/*.entity.js"],
  migrations: ["dist/migrations/*.js"],
});
