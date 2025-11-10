import React from "react";
import "./Cards.css";

export const Lower = ({Info})=>{
    return(
         <div className="foot">
                    <div>
                        <h3>{Info.Salary}</h3>
                        <p>{Info.City}</p>
                    </div>
                    <button className="btn">Apply Now</button>
                </div>
    )
}