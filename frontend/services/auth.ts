import { api } from "./api";

export const loginUser = async (email: string) => {
  const res = await api.post("/auth/login", { email });
  return res.data;
};
