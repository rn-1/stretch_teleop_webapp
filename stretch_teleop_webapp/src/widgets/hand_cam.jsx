import React, { useState, useEffect } from 'react';

const HandCam = () => {
    const [isConnected, setIsConnected] = useState(false);
    const [error, setError] = useState(null);

    useEffect(() => {
        // Initialize camera connection
        // TODO: Add actual camera stream logic
    }, []);

    return (
        <div className="hand-cam-widget">
            <div className="camera-container">
                {isConnected ? (
                    <video
                        className="camera-feed"
                        autoPlay
                        playsInline
                        muted
                    />
                ) : (
                    <div className="camera-placeholder">
                        <p>Hand Camera Feed</p>
                        <p className="status">
                            {error ? `Error: ${error}` : 'Connecting...'}
                        </p>
                    </div>
                )}
            </div>
        </div>
    );
};

export default HandCam;