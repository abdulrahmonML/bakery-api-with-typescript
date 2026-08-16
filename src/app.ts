import express from "express";
import { PrismaClient } from "@prisma/client";

const app = express();
export const prisma = new PrismaClient();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({ message: "Bakery API is running" });
});

export default app;
