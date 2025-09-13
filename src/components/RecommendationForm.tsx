import { useState } from "react";
import type { Book, Recommendation } from "../types";
import { fetchRecommendations } from "../services/api";
import RecommendationList from "./RecommendationList";
import './RecommendationForm.css';

interface RecommendationFormProps {
  selectedBook: Book | null;
}

function RecommendationForm({selectedBook} : RecommendationFormProps) {
    const [count, setCount] = useState(5);
    const [recommendations, setRecommendations] = useState<Recommendation[]>([]);
    const [isLoading, setIsLoading] = useState(false);
    const [error, setError] = useState<string>("");

    const handleSubmit = async (e: React.FormEvent) => {
        e.preventDefault();
        if(!selectedBook) {
            setError("Please select a book first");
            return;
        }

        setIsLoading(true);
        setError("");
        
        try {
            // Pass the book ID (not the whole book object) to the API
            const data = await fetchRecommendations(selectedBook.id, count);
            setRecommendations(data);
        } catch (err) {
            setError("Failed to fetch recommendations. Please try again.");
            console.error("Error fetching recommendations:", err);
        } finally {
            setIsLoading(false);
        }
    };

    return (
        <div className="recommendation-form">
            {selectedBook && (
                <div className="selected-book">
                    <p>Selected: <strong>{selectedBook.title}</strong> by {selectedBook.author}</p>
                </div>
            )}
            
            <form onSubmit={handleSubmit} className="form-container">
                <div className="form-controls">
                    <label className="count-label">
                        Number of Recommendations:
                        <input 
                            type="number" 
                            min="1"
                            max="20"
                            value={count} 
                            onChange={e => setCount(Number(e.target.value))}
                            className="count-input"
                        />
                    </label>
                    <button 
                        type="submit" 
                        disabled={!selectedBook || isLoading}
                        className="submit-button"
                    >
                        {isLoading ? "Getting Recommendations..." : "Get Recommendations"}
                    </button>
                </div>
            </form>

            {error && (
                <div className="error-message">
                    {error}
                </div>
            )}

            {recommendations.length > 0 && (
                <RecommendationList recommendations={recommendations}/>
            )}
        </div>
    );
    
};

export default RecommendationForm;