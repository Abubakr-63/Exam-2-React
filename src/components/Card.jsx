import { ArrowOutward } from "@mui/icons-material";
import { useState } from "react";

export default function Card({bgColor, buttonColor, textColor, image}){
    return (
        <div className="flex items-center gap-15 justify-between shadow-2xl rounded-2xl p-5">
            <aside className="flex flex-col items-start">
                <p className={`text-3xl bg-[${bgColor}] m-1 rounded-lg`}>Search engine</p>
                <p className={`text-2xl bg-[${bgColor}] m-1 rounded-lg`}>optimization</p><br />
                <button className="flex items-center gap-3"><div className={`bg-[${buttonColor}] rounded-full px-1 py-0.5`}><ArrowOutward style={{color : `${textColor}`}}/></div> Learn more</button>
            </aside>
            <div>
                <img src={image} alt="" />
            </div>
        </div>
    )
}