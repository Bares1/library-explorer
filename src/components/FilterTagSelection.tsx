import React from "react";
import type { Tag } from "../types/types"

const VALID_TAGS: Tag[] = [
    'tech', 
    'non-fiction', 
    'fiction', 
    'fantasy', 
    'history', 
    'self-help', 
    'science'
];

export interface FilterTagSelectionProps {
    selectedTag: Tag | "";
    onTagChange: (tag: Tag | "") => void;
}


export const FilterTagSelection = ({selectedTag, onTagChange} : FilterTagSelectionProps) =>{
    
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) =>{
        onTagChange(e.target.value as Tag | "");
    }
    
    return(
        <label>
            <select
                value={selectedTag}
                onChange={handleChange}
            >
                <option value="">All Generes</option>
                {VALID_TAGS.map((tag:Tag) => (
                    <option key={tag} value={tag}>
                        {tag.charAt(0).toUpperCase() + tag.slice(1)}
                    </option>
                ))}
            </select>
        </label>
       
    );
}