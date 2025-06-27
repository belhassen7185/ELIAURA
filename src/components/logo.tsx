import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex items-center">
       <Image 
        src="https://placehold.co/150x52.png" 
        alt="Eliaura Logo"
        width={150}
        height={52}
        data-ai-hint="logo"
        priority
      />
    </div>
  );
}
