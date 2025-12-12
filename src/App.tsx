import React from 'react';
import './App.css';
import type { Book} from './types/types';
import type {Tag} from './types/types'
import { useState } from 'react';
import { useEffect } from 'react';
import { BookCard } from './components/BookCard';
import { ToolBar } from './components/ToolBar';
import { ActiveFilters } from './components/ActiveFilters';

function App() {
  //states
  const [books, setBooks] = useState<Book[]>([]);
  const [search, setSearch] = useState<string>("");
 
  const [selectedTag, setSelectedTag] = useState<Tag | "">("");
  const [selectedRating, setSelectedRating] = useState<number | "">("");

  const [sortMethod, setSortMethod] = useState<string>("");

  const [favorites, setFavorites] = useState<string[]>(() => {
    const saved = localStorage.getItem("favorites");
    return saved ? JSON.parse(saved):[];
  });
  const [showFavorites, setShowFavorites] = useState<boolean>(false);


  const toggleFavorite = (id:string) =>{
    setFavorites(prev => {
      let newFavorites;
      if(prev.includes(id)){
        newFavorites = prev.filter(favoriteId => favoriteId !== id);
      }
      else{
        newFavorites = [...prev, id];
      }
      localStorage.setItem("favorites", JSON.stringify(newFavorites));
      return newFavorites;
    });
  }

  //fetch books 
  useEffect( () => {
    const fetchBooks = async () =>{
      try{
        const res = await fetch("/books.json");
        const data = await res.json();
        setBooks(data);
      }catch(error){
        console.error("Failed to fetch books: ", error);
      }
    };
    fetchBooks();

  }, []);

  //handle filters, sort and search
  const filteredBooks = books.filter((book) =>{
    const term = search.toLowerCase();
    const matchesSearch = book.author.toLowerCase().includes(term) || book.title.toLowerCase().includes(term);

    const matchesTag = selectedTag === "" || book.tags.includes(selectedTag);
    const matchesRating = selectedRating === "" || book.rating >= selectedRating;
    const matchesFavorite = showFavorites ? favorites.includes(String(book.id)) : true;

    return matchesFavorite && matchesSearch && matchesTag && matchesRating;
  })

  const sortedBooks = [...filteredBooks].sort((a,b)=>{
    if(sortMethod === "title a-z"){
      return a.title.localeCompare(b.title);
    }
    else if(sortMethod === "title z-a"){
      return b.title.localeCompare(a.title);
    }
    else if(sortMethod === "rating high-low"){
      return b.rating - a.rating;
    }
    else if(sortMethod === "rating low-high"){
      return a.rating-b.rating;
    }
    return 0;
  })

  const handleReset = () => { 
    setSelectedRating("");
    setSelectedTag("");
  }

  const handleToggleChange = () => {
    setShowFavorites(prev => !prev)
  }

  //props
  const searchProps = {
    value: search,
    onSearchChange: setSearch
  };

  const tagProps = {
    selectedTag,
    onTagChange: setSelectedTag
  };

  const ratingProps = {
    selectedRating,
    onRatingChange: setSelectedRating
  };

  const sortProps = {
    sortMethod,
    onSortChange: setSortMethod
  };


  return (
    <div className="App">
      <h1>Welcome To Library-Explorer</h1>
      <ToolBar
        searchBarProps={searchProps}
        filterTagSelectionProps={tagProps}
        filterRatingsSelectionProps={ratingProps}
        sortSelectionProps={sortProps}
        onResetFilters={handleReset}
        showFavorites={showFavorites}
        onToggleShowFavorites={handleToggleChange}
      />

      <ActiveFilters 
        selectedTag={selectedTag} 
        selectedRating={selectedRating} 
      />
      
      <section className="book-grid">
        {sortedBooks.length > 0 ? (
          sortedBooks.map((book) => (
            <BookCard
              key={book.id} 
              book={book} 
              onToggleFavorite={toggleFavorite} 
              isFavorite={favorites.includes(String(book.id))} 
            />
          ))
        ) : (
          <div className="no-results">
            {search ? (
              <h3>No books match your search for "{search}". Please try again.</h3>
            ) : (
              showFavorites ? (
                favorites.length === 0 ? (
                  <h3>You haven't added any favorites yet.</h3>
                ) : (
                  <h3>No favorite books match the selected filters.</h3>
                )
              ) : (
                <h3>No books match the selected filters.</h3>
              )
            )}
          </div>
        )}
      </section>
      
    </div>
  );
}

export default App;
