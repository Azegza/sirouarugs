/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React from 'react';

export default function SirouaBerberLogo({ className = "w-10 h-10" }: { className?: string }) {
  return (
    <svg 
      viewBox="0 0 100 100" 
      fill="none" 
      xmlns="http://www.w3.org/2000/svg" 
      className={className}
      id="siroua-handmade-logo"
    >
      {/* Top Fringes */}
      <path d="M 33 22 Q 32 17 31 17" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M 44 22 Q 43 17 42 17" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M 56 22 Q 55 17 54 17" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M 67 22 Q 66 17 65 17" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" fill="none" />

      {/* Bottom Fringes */}
      <path d="M 33 78 Q 32 83 31 83" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M 44 78 Q 43 83 42 83" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M 56 78 Q 55 83 54 83" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" fill="none" />
      <path d="M 67 78 Q 66 83 65 83" stroke="#000000" strokeWidth="1.5" strokeLinecap="round" fill="none" />

      {/* Rug Base Card */}
      <rect 
        x="27" 
        y="22" 
        width="46" 
        height="56" 
        rx="1"
        fill="#FFFFFF" 
        stroke="#000000" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />

      {/* Top Zigzag Pattern */}
      <path 
        d="M 27 29.5 L 30.83 25 L 34.66 29.5 L 38.5 25 L 42.33 29.5 L 46.16 25 L 50 29.5 L 53.83 25 L 57.66 29.5 L 61.5 25 L 65.33 29.5 L 69.16 25 L 73 29.5" 
        stroke="#000000" 
        strokeWidth="4" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        fill="none" 
      />
      <path 
        d="M 27 29.5 L 30.83 25 L 34.66 29.5 L 38.5 25 L 42.33 29.5 L 46.16 25 L 50 29.5 L 53.83 25 L 57.66 29.5 L 61.5 25 L 65.33 29.5 L 69.16 25 L 73 29.5" 
        stroke="#B84326" 
        strokeWidth="2.2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        fill="none" 
      />

      {/* Bottom Zigzag Pattern */}
      <path 
        d="M 27 70.5 L 30.83 75 L 34.66 70.5 L 38.5 75 L 42.33 70.5 L 46.16 75 L 50 70.5 L 53.83 75 L 57.66 70.5 L 61.5 75 L 65.33 70.5 L 69.16 75 L 73 70.5" 
        stroke="#000000" 
        strokeWidth="4" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        fill="none" 
      />
      <path 
        d="M 27 70.5 L 30.83 75 L 34.66 70.5 L 38.5 75 L 42.33 70.5 L 46.16 75 L 50 70.5 L 53.83 75 L 57.66 70.5 L 61.5 75 L 65.33 70.5 L 69.16 75 L 73 70.5" 
        stroke="#B84326" 
        strokeWidth="2.2" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
        fill="none" 
      />

      {/* Center Large Terracotta Diamond */}
      <path 
        d="M 50 35 L 66 50 L 50 65 L 34 50 Z" 
        fill="#B84326" 
        stroke="#000000" 
        strokeWidth="2.5" 
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />

      {/* Inner Yellow Diamond */}
      <path 
        d="M 50 45.5 L 54.5 50 L 50 54.5 L 45.5 50 Z" 
        fill="#FAD02C" 
        stroke="#000000" 
        strokeWidth="1.5"
        strokeLinecap="round" 
        strokeLinejoin="round" 
      />
    </svg>
  );
}
