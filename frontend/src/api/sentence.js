import api from "./api";

export const getTodaySentence = () => {
    return api.get("/today");
};