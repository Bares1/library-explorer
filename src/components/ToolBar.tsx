import React from "react";
import  styles from "./ToolBar.module.css";
import { SearchBar, SearchBarProps } from "./SearchBar";
import { FilterTagSelection, FilterTagSelectionProps } from "./FilterTagSelection";
import { FilterRatingSelection, FilterRatingSelectionProps } from "./FilterRatingSelection";
import { SortSelection, SortSelectionProps } from "./SortSelection";

export interface ToolBarProps{
    searchBarProps: SearchBarProps;
    filterTagSelectionProps: FilterTagSelectionProps;
    filterRatingsSelectionProps: FilterRatingSelectionProps;
    onResetFilters: () => void;
    showFavorites: boolean;
    onToggleShowFavorites: () => void;
    sortSelectionProps: SortSelectionProps;

};

export const ToolBar = (props:ToolBarProps) => {
    return(
        <div className={styles.container}>
            <div className={styles.searchSection}>
                <SearchBar {...props.searchBarProps} />
            </div>
            <div className={styles.filterSection}>
                <FilterTagSelection {...props.filterTagSelectionProps} />
                <FilterRatingSelection {...props.filterRatingsSelectionProps} />
                <button onClick={props.onResetFilters}>
                    Reset Filters
                </button>           
            </div>
            <div>
                <SortSelection {...props.sortSelectionProps} /> 
            </div>
            <div>
                <label style={{ display: 'flex', alignItems: 'center', cursor: 'pointer', marginLeft: '15px' }}>
                    <input 
                        type="checkbox" 
                        checked={props.showFavorites}
                        onChange={props.onToggleShowFavorites}
                        style={{ marginRight: '5px' }}
                    />
                    Show Favorites Only
                </label>
            </div>
        </div>
    );
}


