import React from "react";

const RATINGS : number[] = [
    0.0,
    0.5,
    1.0,
    1.5,
    2.0,
    2.5,
    3.0,
    3.5,
    4.0,
    4.5,
    5.0
];

export interface FilterRatingSelectionProps{
    selectedRating: number | "";
    onRatingChange: (rating: number | "" ) => void;
}

export const FilterRatingSelection = ({selectedRating, onRatingChange} : FilterRatingSelectionProps) => {
    const handleChange = (e: React.ChangeEvent<HTMLSelectElement>) =>{            
        const val = e.target.value;
        onRatingChange(val === "" ? "" : Number(val));
    };

    return(
        <label>        
            <select
            value={selectedRating}
            onChange={handleChange}
            >
                <option value="">All Ratings</option>
                {RATINGS.map((rating) => (
                    <option key={rating} value={rating}>{rating}</option>
                ))}

            </select>
        </label>
    )
}