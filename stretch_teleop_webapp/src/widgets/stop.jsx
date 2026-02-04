import React from "react";
import "./stop.css"

async function stop(){
    var resp = await fetch("192.168.1.2:8000/stop");
}


const Stop = () => {
    return (
        <button className="stop-button" onMouseDown={(stop)}>
                <p>STOP</p>
        </button>
    );
}


export default Stop;