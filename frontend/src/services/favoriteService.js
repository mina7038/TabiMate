import api from "../api/api";

export const toggleFavorite = async (sentenceId) => {
  const response = await api.post(`/favorites/${sentenceId}`);
  return response.data;
};

export const getFavorites = async () => {
  const response = await api.get("/favorites");
  return response.data;
};