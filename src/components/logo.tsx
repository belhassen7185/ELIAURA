import React from 'react';
import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex items-center justify-center" data-ai-id="logo-container">
      <Image
        src="https://placehold.co/140x40.png"
        alt="Eliaura Logo"
        width={140}
        height={40}
        data-ai-hint="company logo"
      />
    </div>
  );
}
