
'use client';

import { useEffect } from 'react';
import { useRouter } from 'next/navigation';

// This page now simply redirects to the list view.
export default function FacturationRedirectPage() {
  const router = useRouter();

  useEffect(() => {
    router.replace('/dashboard/facturation/list');
  }, [router]);

  return (
    <div className="flex h-full w-full items-center justify-center">
      <p>Chargement des documents...</p>
    </div>
  );
}
