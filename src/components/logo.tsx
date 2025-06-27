import Image from 'next/image';

export function Logo() {
  return (
    <div className="flex items-center">
       <Image 
        src="/logo.png" 
        alt="StockSync Logo"
        width={150}
        height={62}
        data-ai-hint="logo wordmark"
        priority
      />
    </div>
  );
}
