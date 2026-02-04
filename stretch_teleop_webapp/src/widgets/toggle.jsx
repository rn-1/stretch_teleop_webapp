import React from "react";


const Toggle = ({title, handleToggle}) =>{

    return(
        <button className="toggle" onClick={() => handleToggle()}>
            {title}
        </button>
    );

}

export default Toggle;