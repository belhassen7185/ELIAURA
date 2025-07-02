import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex items-center">
       <Image 
        src="/logo.png" 
        alt="Eliaura Logo"
        width={180}
        height={50}
        data-ai-hint="logo wordmark"
        priority
      />
    </div>
  );
}
