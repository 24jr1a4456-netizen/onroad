"use client";
import { MapPin } from 'lucide-react';

export function TrackingMap() {
  return (
    <div className="relative w-full h-96 bg-secondary/50 rounded-lg overflow-hidden p-4 flex items-center justify-center">
      <svg
        width="100%"
        height="100%"
        viewBox="0 0 300 200"
        preserveAspectRatio="xMidYMid meet"
        className="absolute inset-0 w-full h-full"
      >
        <style>
          {`
            .car-path {
              animation: car-move 10s linear infinite;
              transform-origin: center;
              offset-path: path('M30,150 C80,50 220,50 270,150');
            }
            @keyframes car-move {
              0% { motion-offset: 0%; offset-distance: 0%; }
              100% { motion-offset: 100%; offset-distance: 100%; }
            }
            .pulse {
                animation: pulse-animation 2s infinite;
            }
            @keyframes pulse-animation {
                0% { transform: scale(1); opacity: 1; }
                50% { transform: scale(1.5); opacity: 0.5; }
                100% { transform: scale(1); opacity: 1; }
            }
          `}
        </style>
        {/* Path */}
        <path
          d="M30,150 C80,50 220,50 270,150"
          stroke="hsl(var(--border))"
          strokeWidth="2"
          fill="none"
          strokeDasharray="5,5"
        />

        {/* Car Icon */}
        <g className="car-path">
          <svg
            x="-12"
            y="-12"
            width="24"
            height="24"
            viewBox="0 0 24 24"
            fill="hsl(var(--primary))"
            stroke="hsl(var(--primary-foreground))"
            strokeWidth="1.5"
          >
            <path d="M14 16.5V15a2 2 0 0 0-2-2h-4a2 2 0 0 0-2 2v1.5" />
            <path d="M20 10h-2.34a2 2 0 0 0-1.9-1.55c-1.22-.23-2.45-.23-3.67 0A2 2 0 0 0 10.14 10H6" />
            <path d="M20.9 13.6a1 1 0 0 0-1-1.6H4.1a1 1 0 0 0-1 1.6l-1.7 5.1c-.2.6.3 1.3 1 1.3h18.2c.7 0 1.2-.7 1-1.3Z" />
          </svg>
        </g>
      </svg>
      {/* Start Pin (User) */}
      <div className="absolute" style={{ top: '68%', left: 'calc(10% - 12px)' }}>
         <MapPin className="w-6 h-6 text-foreground fill-background pulse" />
         <span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-popover px-2 py-1 rounded-md text-xs shadow-lg">You</span>
      </div>

      {/* End Pin (Destination) */}
      <div className="absolute" style={{ top: '68%', right: 'calc(10% - 12px)' }}>
        <MapPin className="w-6 h-6 text-primary fill-background" />
        <span className="absolute -top-6 left-1/2 -translate-x-1/2 bg-popover px-2 py-1 rounded-md text-xs shadow-lg">Destination</span>
      </div>
    </div>
  );
}
