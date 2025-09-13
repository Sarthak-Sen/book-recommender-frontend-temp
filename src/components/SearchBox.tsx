import { useState } from "react";
import type { Book } from "../types";
import "./SearchBox.css";

interface SearchBoxProps {
    books: Book[];
    onSelectBook: (book: Book) => void;
}

const SearchBox = ({books, onSelectBook} : SearchBoxProps) => {
    const [query, setQuery] = useState("");
    const [showDropdown, setShowDropdown] = useState(false);

    // Show only top 20 books initially, then filter based on query
    const getFilteredBooks = () => {
        if (query.trim() === "") {
            return books.slice(0, 20); // Show only top 20 when no search query
        }
        return books.filter(b =>
            b.title.toLowerCase().includes(query.toLowerCase()) ||
            b.author.toLowerCase().includes(query.toLowerCase())
        ).slice(0, 20); // Limit filtered results to 20 as well
    };

    const filtered = getFilteredBooks();

    const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setQuery(e.target.value);
        setShowDropdown(true);
    };

    const handleSelectBook = (book: Book) => {
        setQuery(book.title);
        setShowDropdown(false);
        onSelectBook(book); // This passes the full book object to parent
    };

    const handleInputFocus = () => {
        setShowDropdown(true);
    };

    const handleInputBlur = () => {
        // Delay hiding dropdown to allow click events to fire
        setTimeout(() => setShowDropdown(false), 200);
    };

    return(
        <div className="search-box">
            <input
               type="text"
               placeholder="Search Your Book"
               value={query}
               onChange={handleInputChange}
               onFocus={handleInputFocus}
               onBlur={handleInputBlur}
            />
            {showDropdown && filtered.length > 0 && (
                <ul className="dropdown">
                    {filtered.map((book) => (
                        <li 
                            key={book.id} 
                            onClick={() => handleSelectBook(book)}
                            className="dropdown-item"
                        >
                            {book.title} - {book.author}
                        </li>
                    ))}
                </ul>
            )}
        </div>
    );
};

export default SearchBox;