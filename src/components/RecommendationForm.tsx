import { useState } from "react";
import type { Book, Recommendation } from "../types";
import { fetchRecommendations } from "../services/api";
import RecommendationList from "./RecommendationList";

interface RecommendationFormProps {
  selectedBook: Book | null;
}

function RecommendationForm({selectedBook} : RecommendationFormProps) {
    const [count, setCount] = useState(5);
    const [recommendations, setRecommendations] = useState<Recommendation[]>([]);

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if(!selectedBook) return;

        const data = await fetchRecommendations(selectedBook?.id, count);
        setRecommendations(data);
    };

    return (
        <div className="recommendation-form">
            <form onSubmit={handleSubmit}>
                <label>
                    Number of Recommendations
                    <input type="number" min="1"
                    value={count} onChange={e => setCount(Number(e.target.value))}/>
                </label>
                <button type="submit">Get Recommendations</button>
            </form>
            {recommendations.length > 0 && (
                <RecommendationList recommendations = {recommendations}/>
            )}
        </div>
    );
    
};

export default RecommendationForm;
