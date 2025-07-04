import React from 'react';

export function Logo() {
  return (
    <div className="flex items-center justify-center" data-ai-id="logo-container">
      <svg 
        width="140" 
        height="40" 
        viewBox="0 0 140 40" 
        xmlns="http://www.w3.org/2000/svg" 
        className="fill-current text-sidebar-foreground"
      >
        <title>Eliaura</title>
        <text 
          x="50%" 
          y="50%" 
          dominantBaseline="middle" 
          textAnchor="middle" 
          fontFamily="Inter, sans-serif" 
          fontSize="26" 
          fontWeight="bold"
          letterSpacing="1"
        >
          ELIAURA
        </text>
      </svg>
    </div>
  );
}
