'use client';
import React from 'react';

interface BrandRooflineMotifProps {
  className?: string;
  color?: string;
  strokeWidth?: number;
  variant?: 'single' | 'double' | 'solid';
}

/**
 * Brand Roofline Motif developed directly from the LS Media logo geometry.
 * Represents the architectural gable roofline in flat brand colors.
 */
export const BrandRooflineMotif: React.FC<BrandRooflineMotifProps> = ({
  className = '',
  color = '#E9653B',
  strokeWidth = 24,
  variant = 'single',
}) => {
  if (variant === 'solid') {
    return (
      <svg
        viewBox="0 0 400 200"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`select-none pointer-events-none ${className}`}
        aria-hidden="true"
      >
        <path
          d="M 20 180 L 200 40 L 380 180 Z"
          fill={color}
        />
      </svg>
    );
  }

  if (variant === 'double') {
    return (
      <svg
        viewBox="0 0 500 300"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`select-none pointer-events-none ${className}`}
        aria-hidden="true"
      >
        {/* Upper roofline */}
        <path
          d="M 40 240 L 250 80 L 460 240"
          stroke={color}
          strokeWidth={strokeWidth}
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Offset parallel roofline */}
        <path
          d="M 100 270 L 250 150 L 400 270"
          stroke={color}
          strokeWidth={strokeWidth * 0.75}
          strokeLinecap="round"
          strokeLinejoin="round"
          opacity={0.4}
        />
      </svg>
    );
  }

  // Single architectural pitched roofline (matching LS Media logo gable angle)
  return (
    <svg
      viewBox="0 0 500 220"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`select-none pointer-events-none ${className}`}
      aria-hidden="true"
    >
      <path
        d="M 30 190 L 250 40 L 470 190"
        stroke={color}
        strokeWidth={strokeWidth}
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
};
