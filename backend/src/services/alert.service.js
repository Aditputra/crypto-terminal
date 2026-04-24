import { prisma } from "../config/db.js";

export const createAlert = (data) => prisma.alert.create({ data });

export const getAlerts = (userId) =>
  prisma.alert.findMany({ where: { userId: Number(userId) } });
