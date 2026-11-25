
import api from "./api";

export const getUsers = async () => {
  const res = await api.get("/users");
  return res.data;
};
export const getAdmin = async () => {
  const res = await api.get("/admin");
  return res.data;
};

export const registerUser = async (userData) => {
  const res = await api.post("/users", userData);
  return res.data;
};


export const toggleBlockUser = async (user) => {
  const res = await api.patch(`/users/${user.id}`, {
    isBlocked: !user.isBlocked,
  });

  return res.data;
};