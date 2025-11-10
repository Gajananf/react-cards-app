import React from "react";
import "./Cards.css";
import { Top } from "./Top";
import { Middle } from "./Middle";
import { Lower } from "./Lower";


export const Cards = ({Details}) => {
    return (
        <>
            <div className="container">
              <Top Info={Details}/>
               <Middle Info={Details} />
               <Lower Info={Details}/>     
            </div>
        </>
    );
};
