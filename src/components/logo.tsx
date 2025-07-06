import React from 'react';
import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex items-center justify-center" data-ai-id="logo-container">
      <Image
        src="/logo.png"
        alt="Eliaura Logo"
        width={150}
        height={50}
        unoptimized
      />
    </div>
  );
}
