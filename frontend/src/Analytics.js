import React from 'react';
import Iframe from 'react-iframe';

const Analytics = () => {
  return (
    <div style={{ height: "80vh" , width:"90%"}}>
      <h2>Analytics Dashboard</h2>
      <Iframe 
        url="http://localhost:8501"
        width="100%"
        height="100%"
        display="initial"
        position="relative"
      />
    </div>
  );
}

export default Analytics;
