import { getTodaySentence as getTodaySentenceApi } from "../api/sentence";

export async function getTodaySentence() {
    const response = await getTodaySentenceApi();
    return response.data;
}