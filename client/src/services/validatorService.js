import api from "./api";

export async function validateIdentifiers(input) {
  const response = await api.post("/validate", { input });
  return response.data;
}
