import React, {useState} from "react";
import {FaStarOfDavid} from "react-icons/fa";

const createArray = length => [...Array(length)];

const Star = ({selected=false, onSelect = f => f}) => (
    <FaStarOfDavid color={selected ? "red" : "grey"} onClick={onSelect}/>
);

export default function StarRating({totalStars=5}){
    const [selectedStars, setSelectedStars] = useState(3);
    return (
        <>
            {createArray(totalStars).map((_, i) => (
                <Star key={i} selected={selectedStars > i} onSelect={() => setSelectedStars(i + 1)}/>
            ))}
            <p>{selectedStars} of {totalStars} stars</p>
        </>
    );
}