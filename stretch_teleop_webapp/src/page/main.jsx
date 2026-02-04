import React from "react";
import { useState, useEffect } from "react";

import Dpad from "../widgets/dpad";
import Arm from "../widgets/arm";
import OverheadCamera from "../widgets/overhead";
import HandCam from "../widgets/hand_cam";
import Stop from "../widgets/stop";
import Toggle from "../widgets/toggle";




async function start_connection(){
    var resp = await fetch("192.168.1.2:8000/ws/teleop" ).then((response) => response.text()).then((response) => response.json());
    return resp;
}

async function get_status(){
    var resp = await fetch("192.168.1.2:8000/status" ).then((response) => response.text()).then((response) => response.json());
}

const Main = () => {

    const [isConnected, setIsConnected] = useState(0);

    const [fastMode, setFastMode] = useState(false);
    const [precMode, setPrecMode] = useState(false);

    const handleModeToggle = (type) => {
        // there's also something else to do!
        if(precMode && (type === "Fast Mode")){
            setFastMode(false);
            setPrecMode(true);
        }
        if(fastMode && (type === "Precision Mode")){
            setFastMode(true);
            setPrecMode(true);
        }
    }

    return (
        <div>
            <div style = {{
                display: 'flex',
                justifyContent: 'center',
                alignItems: 'center',
                padding: '20px',
                backgroundColor: isConnected ? 'green' : 'yellow',
            }}>
                <p> {isConnected ? "Connected" : "Attempting to connect..."}</p>
            </div>
            <div style={{
                justifyContent: 'center',
                alignContent: 'center',
                alignItems: 'center',
                justifyItems: 'center',
            }}>
                <div style={{
                        display: 'grid', 
                        gridTemplateColumns: 'repeat(2, 40%)', 
                        gap: '200px', 
                        width: "70%",
                        gridRow: 3,
                    }}>
                    <div className="grid_item">
                        <OverheadCamera></OverheadCamera>
                    </div>
                    <div className="grid_item">
                        <HandCam></HandCam>
                    </div>
                    <div className="grid_item">
                        <Dpad></Dpad>
                    </div>
                    <div className="grid_item">
                        <Arm></Arm>
                    </div>
                </div>
                <div style={{
                    padding: '30px',
                    display: 'flex',
                    flexDirection: "row",
                }}>
                        <Stop></Stop>
                        <Toggle title="Precision Mode" handleToggle={}></Toggle>
                        <Toggle title="Fast Mode"></Toggle>
                </div>
            </div>
        </div>
    );
}


export default Main;

