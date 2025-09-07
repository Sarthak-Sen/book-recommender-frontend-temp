import { useState } from "react";
import type { Book } from "../types";
// import "./SearchBox.css";

interface SearchBoxProps {
    books: Book[];
    onSelectBook: (book: Book) => void;
}

const SearchBox = ({books, onSelectBook} : SearchBoxProps) => {
    const [query, setQuery] = useState("");

    const filtered = books.filter(b =>
        b.title.toLowerCase().includes(query.toLowerCase())
    );
    return(
        <div className="search-box">
            <input
               type="text"
               placeholder="Search Your Book"
               value={query}
               onChange={e => setQuery(e.target.value)}
            />
                <ul>
                    {filtered.map((book) => (
                        <li key={book .id} onClick={() => onSelectBook(book)}>
                            {book .title} - {book .author}
                        </li>
                    ))}
                </ul>
        </div>
    );
};

export default SearchBox;