import { useEffect, useState } from "react";
import type { Book } from "./types";
import { fetchBooks } from "./services/api";
import SearchBox from "./components/SearchBox";
import RecommendationForm from "./components/RecommendationForm";
import "./App.css";

function App() {
    
  const [books, setBooks] = useState<Book[]>([]);
  const [selectedBook, setSelectedBook] = useState<Book | null>(null);

  useEffect(() => {
    fetchBooks().then(setBooks);
  }, []);

  return(
    <div className="app">
      <h1 className="app-title">Book Recommendation</h1>
      <SearchBox books={books} onSelectBook={setSelectedBook} />
      <RecommendationForm selectedBook={selectedBook} />
    </div>
  );

}

export default App;