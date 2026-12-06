import api from "../api/api";

export const getLearning = async () => {
  const response = await api.get("/learning");

  return response.data;
};

export const completeLearning = async () => {
  const response = await api.post("/learning/complete");

  return response.data;
};

export const getLearningStats = async () => {
  const response = await api.get("/learning/stats");

  return response.data;
};
