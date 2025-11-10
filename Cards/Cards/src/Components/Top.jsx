import React from "react";
import "./Cards.css";
import {Bookmark} from 'lucide-react'
import Data from '../Details.json';


export const Top = ({Info})=>{
    return(
        <>
        <div className="top">
                  <img
                    src={Info.Img} className="Card-img"
                />
                <button className="Save-btn">Save<Bookmark/></button>
              </div>
        </>
    )
}