import type { Recommendation } from "../types";
import './RecommendationList.css';

interface RecommendationListProps {
    recommendations: Recommendation[];
}

function RecommendationList({ recommendations }: RecommendationListProps) {
    return(
        <div className="recommendation-grid">
            {recommendations.map(book => (
                <div key={book.id} className="recommendation-card">
                     {book.coverUrl ? (
                        <img src={book.coverUrl} alt={book.title} />) : 
                        (
                            <div className="placeholder">No Image</div>
                        )}
                    <h3>{book.title}</h3>
                    <p>{book.author}</p>
                    <small>Score: {book.predictedScore.toFixed(2)}</small>
                </div>
            ))}
        </div>
    );
};

export default RecommendationList;