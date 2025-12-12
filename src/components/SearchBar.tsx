import React from "react";

export interface SearchBarProps{
    value: string;
    onSearchChange: (newValue: string) => void;
}

export const SearchBar = ({value, onSearchChange} : SearchBarProps) => {
    return (
        <div>
            <input 
                type="text"
                placeholder="Search books by Title or Author..."
                value={value}
                onChange={(e) => onSearchChange(e.target.value)}
                >
            </input>
        </div>
    )
}