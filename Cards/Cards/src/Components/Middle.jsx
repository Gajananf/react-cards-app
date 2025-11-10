import React from "react";
import "./Cards.css";
export const Middle = ({Info})=>{
    return(
         <div className="middle">
                    <h4>{Info.Company} <span className="Title-Span">5 days ago</span></h4>
                    <h2>{Info.Title}</h2>
                    <div className="Duration">
                        <div className="Dur">{Info.JobType}</div>
                        <div className="Dur">{Info.ExperienceLevel}</div>
                    </div>
      </div>
    )
}