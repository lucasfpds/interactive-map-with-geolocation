import React from 'react';

interface MapPinProps {
  color?: string;
  size?: 'small' | 'medium' | 'large';
  className?: string;
}

export const MapPin: React.FC<MapPinProps> = ({
  color = '#3B82F6',
  size = 'medium',
  className = ''
}) => {
  const sizeMap = {
    small: 20,
    medium: 24,
    large: 32,
  };

  const svgSize = sizeMap[size];

  return (
    <svg
      width={svgSize}
      height={svgSize}
      viewBox="0 0 24 24"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`drop-shadow-md ${className}`}
      style={{ filter: 'drop-shadow(0 2px 4px rgba(0,0,0,0.3))' }}
    >
      <path
        d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"
        fill={color}
        stroke="white"
        strokeWidth={1.5}
      />
      <circle
        cx="12"
        cy="9"
        r="2.5"
        fill="white"
      />
    </svg>
  );
};
