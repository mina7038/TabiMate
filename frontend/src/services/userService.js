import { getMe } from "../api/user";

export async function getMyInfo() {
    const response = await getMe();
    return response.data;
}