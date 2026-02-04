import React from 'react';

const OverheadCamera = () => {
    return (
        <div style={{
            width: '100%',
            height: '100%',
            backgroundColor: '#f0f0f0',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            borderRadius: '8px',
            border: '2px solid #ccc'
        }}>
            <div style={{
                textAlign: 'center',
                color: '#666'
            }}>
                <p style={{ fontSize: '18px', marginBottom: '10px' }}>Overhead Camera View</p>
                <p style={{ fontSize: '14px', color: '#999' }}>Camera feed will display here</p>
            </div>
        </div>
    );
};

export default OverheadCamera;