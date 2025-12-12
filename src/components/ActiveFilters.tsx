import React from "react";
import type {Tag} from "../types/types";
import styles from "./ActiveFilters.module.css"

export interface ActiveFiltersProps{
    selectedTag: Tag | "";
    selectedRating: number | "";
}

export const ActiveFilters = (props: ActiveFiltersProps) => {
    return(
        <section className={styles.container}>
        {(props.selectedTag || props.selectedRating) && (
      <div className={styles.text}>
        Active Filters: 
        {props.selectedTag && (
          <span> 
            {" " + props.selectedTag.charAt(0).toUpperCase() + props.selectedTag.slice(1)} Genre
          </span>
        )}
        {(props.selectedTag && props.selectedRating !== "") && <span>, </span>}
        {props.selectedRating !== "" && (
          <span> Minimum rating of {props.selectedRating}</span>
        )}
      </div>
      )}      
      </section>
    )
}