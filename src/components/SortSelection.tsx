import React from "react";

export interface SortSelectionProps{
    sortMethod: string;
    onSortChange: (value:string) => void;
}

export const SortSelection = (props: SortSelectionProps) => {
    return(
        <div>
           <select
            value={props.sortMethod}
            onChange={(e) => props.onSortChange(e.target.value)}>
                <option value="">Sort By...</option>
                <option value="title a-z">Title (A - Z)</option>
                <option value="title z-a">Title (Z - A)</option>
                <option value="rating high-low">Rating (High - Low)</option>
                <option value="rating low-high">Rating (Low - High)</option>
            </select> 
        </div>
    );
}