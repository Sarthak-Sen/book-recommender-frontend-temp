import axios from "axios";
import type {Book, Recommendation} from "../types";

//Axios Instance
const api = axios.create({
    baseURL: "https://bookrecommender-api.onrender.com/api/Recommendation",
});

export const fetchBooks = async() : Promise<Book[]> => {
    const res = await api.get("/books");
    return res.data;
};

export const fetchRecommendations = async (
    bookId: number,
    topN: number
): Promise<Recommendation[]> => {
    const res = await api.get(`/recommend/${bookId}/${topN}`);
    return res.data
};
