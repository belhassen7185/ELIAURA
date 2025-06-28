import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex items-center">
       <Image 
        src="/logo.png" 
        alt="Eliaura Logo"
        width={120}
        height={97}
        data-ai-hint="logo wordmark"
        priority
      />
    </div>
  );
}
