import { prisma } from "../config/db.js";

export const loginOrCreateUser = async (email) => {
  let user = await prisma.user.findUnique({ where: { email } });

  if (!user) {
    user = await prisma.user.create({ data: { email } });
  }

  return user;
};
