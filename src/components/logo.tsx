import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex w-full items-center justify-center">
       <Image 
        src="/logo.png" 
        alt="Eliaura Logo"
        width={150}
        height={89}
        data-ai-hint="company logo"
        priority
      />
    </div>
  );
}
