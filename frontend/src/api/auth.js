import api from "./client";

export const isAuthenticated = () => Boolean(localStorage.getItem("adminToken"));

export const adminLogin = async (payload) => {
  const res = await api.post("/auth/admin/login", payload);
  localStorage.setItem("adminToken", res.data.token);
  return res.data;
};

export const adminLogout = () => {
  localStorage.removeItem("adminToken");
};
