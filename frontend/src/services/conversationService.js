import api from "../api/api";

// 카테고리별 회화 목록 조회
export const getConversationScenarios = async (category) => {
  const response = await api.get("/conversation/scenarios", {
    params: {
      category: category.toUpperCase(),
    },
  });

  return response.data;
};

// 회화 상세 조회
export const getConversationDetail = async (id) => {
  const response = await api.get(`/conversation/scenarios/${id}`);

  return response.data;
};
