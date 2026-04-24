import { prisma } from "../config/db.js";

export const getWatchlist = (userId) =>
  prisma.watchlist.findMany({ where: { userId: Number(userId) } });

export const addWatchlist = (userId, symbol) =>
  prisma.watchlist.create({
    data: { userId: Number(userId), symbol },
  });

export const deleteWatchlist = (id) =>
  prisma.watchlist.delete({ where: { id: Number(id) } });
