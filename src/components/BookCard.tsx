import React from "react";
import type { Book, Tag } from "../types/types";
import styles from './BookCard.module.css';

interface BookCardProps{
    book: Book;
    isFavorite: boolean;
    onToggleFavorite: (id:string) => void;
}

export const BookCard = ({book, isFavorite, onToggleFavorite}:BookCardProps) => {
    return(
        <div className={styles.card}>
            <img 
                src={book.img_url} 
                alt={book.title} 
                className={styles.bookImage}
            />
            <div className={styles.header}>
                <h2>
                    {book.title}
                </h2>
                <button 
                    onClick={() => onToggleFavorite(book.id)}
                    className={styles.favButton}
                    title={isFavorite ? "Remove from favorites" : "Add to favorites"}
                >
                    {isFavorite ? "★" : "☆"}
                </button>
            </div>
            
            <h4>Written by: {book.author}</h4>
            
            <ul className={styles.bookInfo}>
                <li>Publish year: {book.year}</li>
                <li>Rating: {book.rating}</li>
                <li>
                    Genre: {book.tags.map(tag => tag.charAt(0).toUpperCase() + tag.slice(1)).join(", ")}
                </li>
            </ul>
            
            <p className={styles.bookInfo}>{book.description}</p>
        </div>
    );

}